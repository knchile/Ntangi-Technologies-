import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label="Ntangi Technologies — home">
      <Image
        src="/brand/ntangi-icon-square.png"
        alt=""
        width={36}
        height={36}
        priority
        className="h-8 w-8 shrink-0 sm:h-9 sm:w-9"
      />
      <span className="font-display text-lg font-semibold tracking-tight sm:text-xl">
        <span className={tone === "dark" ? "text-white" : "text-ink-900"}>Ntangi</span>{" "}
        <span className="text-gold-500">Tech</span>
      </span>
    </Link>
  );
}
