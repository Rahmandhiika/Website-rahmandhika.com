import Link from "next/link";
import { site } from "@/content/site";
import { Icon } from "./Icon";
import { ThemeToggle } from "./ThemeToggle";
import { MotionToggle } from "./MotionToggle";

const item = "rounded-full px-4 py-2 text-sm font-bold hover:bg-cream";

export function Nav() {
  return (
    <div className="sticky top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Main"
        className="flex w-full max-w-[720px] items-center justify-between gap-2 rounded-full border border-ink/10 bg-surface/80 py-2 pl-3 pr-2 shadow-[0_8px_24px_rgba(22,24,29,0.08)] backdrop-blur"
      >
        <Link href="/" className="grid h-10 w-10 place-items-center rounded-full bg-blue font-display text-sm text-white" aria-label="Home">
          RD
        </Link>
        <div className="flex items-center gap-1">
          <a className={`${item} hidden sm:inline-block`} href="/#work">Work</a>
          <a className={`${item} hidden sm:inline-block`} href="/#services">Services</a>
          <a className={`${item} hidden sm:inline-block`} href="/#about">About</a>
          <MotionToggle />
          <ThemeToggle />
          <a
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-cream transition-colors hover:bg-blue"
            href={site.cvHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="file" size={16} />
            View CV
          </a>
        </div>
      </nav>
    </div>
  );
}
