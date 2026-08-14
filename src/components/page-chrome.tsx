import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Logo } from "./logo";

/**
 * Chrome for the standalone pages. Wayfinding first: the mark takes you home
 * and the back link names where it goes, so nobody gets stuck on a form.
 */
export function PageChrome({
  children,
  backLabel = "Back to airocity.in",
}: {
  children: React.ReactNode;
  backLabel?: string;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-rule bg-paper">
        <div className="mx-auto flex h-18 max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/" className="focus-ring press shrink-0 rounded-sm">
            <Logo width={180} priority className="h-auto w-[140px] sm:w-[180px]" />
          </Link>
          <Link
            href="/"
            className="focus-ring press inline-flex items-center gap-2 rounded-full px-3 py-2 text-[0.92rem] text-ink-70 transition-colors hover:text-ink"
          >
            <ArrowLeft size={16} aria-hidden />
            <span className="hidden sm:inline">{backLabel}</span>
            <span className="sm:hidden">Back</span>
          </Link>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-rule bg-paper">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="meta text-ink-50">
            Airocity Visas · Rohit House, Connaught Place, New Delhi
          </p>
          <p className="meta text-ink-50">
            <a href="tel:+919084597345" className="focus-ring hover:text-ink">
              +91 90845 97345
            </a>
            {" · "}
            <a href="mailto:info@airocity.in" className="focus-ring hover:text-ink">
              info@airocity.in
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
