import Image from "next/image";
import { site } from "@/content/site";
import { ToolDock } from "./ToolDock";
import { Icon } from "./Icon";

const socials = [
  {
    label: "LinkedIn",
    href: site.linkedin,
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
  },
  {
    label: "GitHub",
    href: site.github,
    path: "M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3Z",
  },
  {
    label: "Email",
    href: `mailto:${site.email}`,
    path: "M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 2v.4l10 6.25L22 6.4V6H2Zm20 2.75-9.47 5.92a1 1 0 0 1-1.06 0L2 8.75V18h20V8.75Z",
  },
] as const;

const button = "group inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-bold transition duration-200 motion-safe:hover:-translate-y-0.5 active:translate-y-0";

export function Hero() {
  return (
    <section className="pt-16 pb-16 md:pt-20 md:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1.1fr_1fr] md:px-12">
        <div className="flex min-w-0 flex-col gap-6">
          <p style={{ ["--d" as string]: "0ms" }} className="enter inline-flex w-fit items-center gap-2 rounded-full border border-ink/15 bg-surface/70 px-4 py-2 text-sm font-bold backdrop-blur">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#22a35a]" aria-hidden="true" />
            {site.status}
          </p>
          <div className="enter" style={{ ["--d" as string]: "50ms" }}>
            <h1 className="font-display font-extrabold tracking-[-0.02em] text-[13vw] leading-[0.95] md:text-[5.5vw] xl:text-7xl">Rahmandhika</h1>
            <p className="mt-3 text-lg font-bold text-muted md:text-xl">{site.headline}</p>
          </div>
          <p className="enter max-w-xl text-lg leading-relaxed md:text-xl" style={{ ["--d" as string]: "100ms" }}>{site.tagline}</p>
          <div className="enter flex flex-wrap items-center gap-3" style={{ ["--d" as string]: "150ms" }}>
            <a
              className={`${button} bg-ink text-cream shadow-[0_8px_20px_rgba(22,24,29,0.2)] hover:bg-blue`}
              href={site.cvHref}
              download="Rahmandhika-CV.pdf"
            >
              <Icon name="download" className="transition-transform motion-safe:group-hover:translate-y-0.5" /> Download CV
            </a>
            <a className={`${button} border border-ink/15 bg-surface/80 shadow-[0_8px_20px_rgba(22,24,29,0.06)] backdrop-blur hover:border-ink/40`} href="#work">
              See my work <Icon name="arrowRight" className="transition-transform motion-safe:group-hover:translate-x-1" />
            </a>
            <ul className="flex items-center gap-1 sm:ml-2" aria-label="Contact links">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    {...(s.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    className="grid h-11 w-11 place-items-center rounded-full text-ink transition hover:bg-ink hover:text-cream motion-safe:hover:-translate-y-0.5"
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d={s.path} /></svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="enter relative mx-auto w-full max-w-sm md:-mt-12 md:max-w-md" style={{ ["--d" as string]: "80ms" }}>
          <div className="depth absolute inset-x-[6%] bottom-0 top-[12%] rounded-[32px] bg-blue" style={{ ["--depth" as string]: "-8px" }} aria-hidden="true" />
          <p className="depth absolute -top-1 left-0 z-10 -rotate-6 font-hand text-3xl" style={{ ["--depth" as string]: "22px" }}>hi, I&apos;m {site.shortName}!</p>
          <div className="depth relative" style={{ ["--depth" as string]: "12px" }}>
            <Image
              src="/me/sticker.webp"
              alt={`Portrait of ${site.name}`}
              width={1000}
              height={1000}
              priority
              sizes="(min-width: 768px) 448px, 384px"
              className="relative"
            />
          </div>
        </div>
      </div>
      <ToolDock />
    </section>
  );
}
