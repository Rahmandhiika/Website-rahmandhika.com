import Link from "next/link";
import { services } from "@/content/services";
import { Icon } from "./Icon";

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-28 py-20">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <h2 className="reveal mb-10 text-4xl font-bold tracking-tight md:text-5xl">What I do</h2>
        <ol className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <li key={s.number} className="reveal flex flex-col rounded-[28px] border border-ink/10 bg-surface p-8 shadow-[0_8px_24px_rgba(22,24,29,0.05)]">
              <span className="text-sm font-bold text-blue-ink" aria-hidden="true">{s.number}</span>
              <h3 className="mb-2 mt-2 text-2xl font-bold tracking-tight">{s.title}</h3>
              <p className="text-lg leading-relaxed text-muted">{s.body}</p>
              <Link href={s.proof.href} transitionTypes={["nav-forward"]} className="group mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-4 font-bold text-blue-ink">
                {s.proof.label}
                <Icon name="arrowRight" size={16} className="transition-transform motion-safe:group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
