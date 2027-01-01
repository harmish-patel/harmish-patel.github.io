import { ArrowUpRight } from "lucide-react"
import Reveal from "./Reveal"
import { projects } from "../data/content"
import alsAlly from "../assets/als-ally.jpg"
import alsAllyIcon from "../assets/als-ally-icon.png"
import dayHelperIcon from "../assets/dayhelper-icon.png"

const SCREENS = { "als-ally": alsAlly }
const ICONS = { "als-ally": alsAllyIcon, dayhelper: dayHelperIcon }

export default function Projects() {
  return (
    <section id="projects" className="relative py-16 px-6 bg-tone-4 border-t border-line">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue mb-3">
            §02 — Personal projects
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-ink max-w-2xl">
            My own products
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-px bg-line border border-line">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <article
                className={`bg-paper px-6 pt-8 sm:px-8 grid gap-8 ${
                  SCREENS[p.id] ? "sm:grid-cols-[1fr_200px] lg:grid-cols-[1fr_240px] lg:gap-14" : "pb-8 sm:pb-0"
                }`}
              >
                <div className="sm:pb-8">
                  <span className="font-mono text-xs text-blue">{p.tag}</span>
                  <h3 className={`mt-2 flex items-center gap-3 font-serif text-ink ${SCREENS[p.id] ? "text-2xl sm:text-3xl" : "text-2xl"}`}>
                    {ICONS[p.id] && <img src={ICONS[p.id]} alt="" width={36} height={36} className="rounded-lg" />}
                    {p.name}
                  </h3>
                  {p.description.map((d) => (
                    <p key={d} className="mt-3 max-w-2xl text-ink-2 leading-relaxed">{d}</p>
                  ))}

                  {p.metrics.length > 0 && (
                    <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
                      {p.metrics.map((m) => (
                        <div key={m.label} className="flex flex-col-reverse">
                          <dt className="font-mono text-[11px] uppercase tracking-wide text-ink-3">{m.label}</dt>
                          <dd className="font-serif text-2xl text-ink">{m.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-blue hover:underline"
                      >
                        {l.label} <ArrowUpRight size={14} />
                      </a>
                    ))}
                  </div>
                </div>

                {SCREENS[p.id] && (
                  <div className="self-end h-64 sm:h-[400px] overflow-hidden mx-auto w-[200px] lg:w-[240px] border border-b-0 border-ink">
                    <img src={SCREENS[p.id]} alt={p.alt} className="w-full" width={640} height={1387} />
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
