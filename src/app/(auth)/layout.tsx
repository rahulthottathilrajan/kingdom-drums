import Link from "next/link";
import { Crown } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center bg-muted px-4 py-12">
      <Link href="/" className="mb-8 flex items-center gap-2">
        <Crown className="h-8 w-8 text-primary" />
        <span className="text-2xl font-bold tracking-tight">Kingdom Drums</span>
      </Link>
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}
