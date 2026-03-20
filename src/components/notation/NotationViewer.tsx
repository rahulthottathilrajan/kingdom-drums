"use client";

import { useRef, useEffect, useCallback } from "react";
import type { NotationData } from "@/types/notation";

interface NotationViewerProps {
  notation: NotationData;
  width?: number;
  height?: number;
}

export function NotationViewer({
  notation,
  width = 800,
  height = 200,
}: NotationViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const renderedRef = useRef(false);

  const render = useCallback(async () => {
    const container = containerRef.current;
    if (!container || notation.measures.length === 0) return;

    // Clear previous render
    container.innerHTML = "";
    renderedRef.current = false;

    // Dynamic import VexFlow to avoid SSR issues
    const VF = await import("vexflow");
    const { Renderer, Stave, StaveNote, Voice, Formatter, Annotation, Dot } = VF.default ?? VF;

    const renderer = new Renderer(
      container,
      Renderer.Backends.SVG
    );
    renderer.resize(width, height);
    const context = renderer.getContext();
    context.setFont("Arial", 10);

    const numMeasures = notation.measures.length;
    const measureWidth = Math.max(200, (width - 60) / numMeasures);

    notation.measures.forEach((measure, mIdx) => {
      const x = 10 + mIdx * measureWidth;
      const stave = new Stave(x, 20, measureWidth);

      // First measure gets clef and time sig
      if (mIdx === 0) {
        stave.addClef("percussion");
        stave.addTimeSignature(notation.timeSignature);
      }

      stave.setContext(context).draw();

      // Build notes for each voice
      measure.voices.forEach((voice) => {
        const staveNotes = voice.notes.map((note) => {
          const duration = note.isRest
            ? note.duration + "r"
            : note.duration;

          const staveNote = new StaveNote({
            keys: note.isRest ? ["b/4"] : note.keys,
            duration,
            clef: "percussion",
            autoStem: true,
          });

          // Add dots
          if (note.dots) {
            for (let d = 0; d < note.dots; d++) {
              note.keys.forEach((_: string, ki: number) => {
                staveNote.addModifier(new Dot(), ki);
              });
            }
          }

          // Custom noteheads for cymbals (x heads for keys at g/5, f/5, a/5 etc)
          if (!note.isRest) {
            note.keys.forEach((key, keyIdx) => {
              const pitch = key.split("/")[0];
              const octave = parseInt(key.split("/")[1]);
              // Cymbals are typically at or above f/5, and hi-hat pedal at d/4
              const isCymbal =
                (octave === 5 && ["f", "g", "a", "b"].includes(pitch)) ||
                (octave === 4 && pitch === "d");
              if (isCymbal) {
                staveNote.setKeyStyle(keyIdx, { fillStyle: "#333" });
              }
            });
          }

          // Sticking annotations (R/L above the note)
          if (note.sticking) {
            const ann = new Annotation(note.sticking)
              .setFont("Arial", 10, "bold")
              .setVerticalJustification(Annotation.VerticalJustify.TOP);
            staveNote.addModifier(ann);
          }

          return staveNote;
        });

        // Parse time signature for beat calculation
        const [beats, beatValue] = notation.timeSignature.split("/").map(Number);

        const vfVoice = new Voice({
          numBeats: beats,
          beatValue: beatValue,
        });
        vfVoice.setStrict(false);
        vfVoice.addTickables(staveNotes);

        new Formatter()
          .joinVoices([vfVoice])
          .format([vfVoice], measureWidth - 30);

        vfVoice.draw(context, stave);
      });
    });

    renderedRef.current = true;
  }, [notation, width, height]);

  useEffect(() => {
    render();
  }, [render]);

  if (notation.measures.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-lg border border-dashed border-border bg-muted/50 px-4 py-8 text-sm text-muted-foreground">
        No notation for this exercise
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-white p-2 dark:bg-zinc-900">
      <div ref={containerRef} />
      <div className="mt-1 flex items-center gap-4 px-2 text-xs text-muted-foreground">
        <span>
          {notation.timeSignature} | {notation.tempo} BPM
        </span>
        {notation.swingFeel && <span>Swing</span>}
      </div>
    </div>
  );
}
