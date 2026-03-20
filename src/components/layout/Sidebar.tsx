"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Crown,
  LayoutDashboard,
  BookOpen,
  Flame,
  Trophy,
  Users,
  Settings,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/practice", label: "Practice", icon: BookOpen },
  { href: "/settings", label: "Settings", icon: Settings },
];

const YEARS = [
  { num: 1, label: "Year 1 — Beginner", free: true },
  { num: 2, label: "Year 2 — Intermediate", free: false },
  { num: 3, label: "Year 3 — Advanced", free: false },
  { num: 4, label: "Year 4 — Professional", free: false },
  { num: 5, label: "Year 5 — Mastery", free: false },
];

export function Sidebar() {
  const pathname = usePathname();
  const [yearsOpen, setYearsOpen] = useState(true);

  return (
    <aside className="flex h-full w-64 flex-col border-r border-border bg-card">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b border-border px-5">
        <Crown className="h-6 w-6 text-primary" />
        <span className="text-lg font-bold tracking-tight">Kingdom Drums</span>
      </div>

      {/* Streak badge */}
      <div className="mx-4 mt-4 flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2">
        <Flame className="h-5 w-5 text-primary" />
        <div>
          <div className="text-sm font-semibold text-card-foreground">
            0-day streak
          </div>
          <div className="text-xs text-muted-foreground">
            Start practicing today!
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-4 flex flex-1 flex-col gap-1 px-3">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}

        {/* Years accordion */}
        <button
          onClick={() => setYearsOpen(!yearsOpen)}
          className="mt-4 flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <span className="flex items-center gap-3">
            <Trophy className="h-4 w-4" />
            Curriculum
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform",
              yearsOpen && "rotate-180"
            )}
          />
        </button>
        {yearsOpen && (
          <div className="ml-4 flex flex-col gap-0.5 border-l border-border pl-3">
            {YEARS.map((year) => {
              const href = `/year/${year.num}/month/1/week/1/day/1`;
              const active = pathname.startsWith(`/year/${year.num}`);
              return (
                <Link
                  key={year.num}
                  href={href}
                  className={cn(
                    "flex items-center justify-between rounded-md px-2 py-1.5 text-sm transition-colors",
                    active
                      ? "font-medium text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span>{year.label}</span>
                  {year.free && (
                    <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary">
                      FREE
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        )}

        {/* Community */}
        <Link
          href="/community"
          className={cn(
            "mt-2 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
            pathname.startsWith("/community")
              ? "bg-primary/10 text-primary"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          <Users className="h-4 w-4" />
          Community
        </Link>
      </nav>

      {/* Scripture footer */}
      <div className="border-t border-border p-4">
        <p className="text-xs italic leading-relaxed text-muted-foreground">
          &ldquo;Let everything that has breath praise the Lord.&rdquo;
          <br />
          <span className="font-medium">— Psalm 150:6</span>
        </p>
      </div>
    </aside>
  );
}
