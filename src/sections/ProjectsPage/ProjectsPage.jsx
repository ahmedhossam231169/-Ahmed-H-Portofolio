import { useEffect, useLayoutEffect, useRef } from 'react'
import { projects } from '../../data/projects'
import ProjectPanel from '../Projects/ProjectPanel'
import SectionLabel from '../../components/typography/SectionLabel'
import { useGsap } from '../../animations/utils/useGsap'
import { workHorizontal, workVertical } from '../../animations/projects/workTrack'
import { lineReveal, metaReveal } from '../../animations/typography/reveal'

/**
 * Work — the full index (/projects).
 *
 * The three flagship projects keep the exact panel treatment they have on the home page:
 * same component, same pinned track, same entrance, same node/edge bus. Everything else
 * follows as a hairline index, read the way Journey is read: one row per repo, what it is,
 * and where to open it. Nothing here introduces a new visual language.
 */

const main = projects.filter((p) => p.scale === 3)

// Smaller public repos, each checked against its README and its live deployment.
// Order: by scope. Every one of these has a working live link.
const smaller = [
  {
    name: 'Adasa',
    type: 'Photography blog · Arabic RTL',
    line: 'An Arabic right-to-left blog: one featured post, article pages, and an index with category filters, search and pagination. The filter lives in the URL, so a filtered view can be linked to and survives a reload.',
    tech: ['React 19', 'Vite', 'HeroUI', 'Tailwind 4', 'React Router'],
    live: 'https://adasa-ten.vercel.app',
    github: 'https://github.com/ahmedhossam231169/adasa',
  },
  {
    name: 'Miika Coffee',
    type: 'Brand page · scroll-driven 3D',
    line: 'A single-page brand site for Miika Coffee in Alexandria. One WebGL canvas sits behind the content, and scrolling glides the camera from the hero framing to the drinks instead of cutting between sections.',
    tech: ['React', 'React Three Fiber', 'Framer Motion', 'Tailwind'],
    live: 'https://miika-coffee.vercel.app',
    github: 'https://github.com/ahmedhossam231169/miika-coffee',
  },
  {
    name: '3etra',
    type: 'Restaurant ordering · Arabic RTL',
    line: 'Menu, cart, checkout, a printable invoice and an admin dashboard for a restaurant, in Arabic throughout. No backend: products, orders and the session live in localStorage, so it runs offline.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Tailwind 4', 'i18n'],
    live: 'https://ahmedhossam231169.github.io/3etra/',
    github: 'https://github.com/ahmedhossam231169/3etra',
  },
  {
    name: 'Wanderlust',
    type: 'Travel planner · vanilla JS',
    line: 'Pick a country and city for its holidays, long weekends, weather, events, sun times and currency rates, then save favourites into trip plans. Six public APIs, no framework and no build step.',
    tech: ['JavaScript (ES Modules)', 'Fetch API', '6 public APIs', 'LocalStorage'],
    live: 'https://ahmedhossam231169.github.io/Wanderlust/',
    github: 'https://github.com/ahmedhossam231169/Wanderlust',
  },
  {
    name: 'COSMOS',
    type: 'Space dashboard',
    line: 'NASA’s Astronomy Picture of the Day by date, upcoming rocket launches, and an interactive guide to the planets, in a dark dashboard.',
    tech: ['JavaScript', 'NASA APOD', 'Launch Library 2', 'Solar System OpenData'],
    live: 'https://ahmedhossam231169.github.io/cosmos-space/',
    github: 'https://github.com/ahmedhossam231169/cosmos-space',
  },
  {
    name: 'ContactHub',
    type: 'Contact manager · CRUD',
    line: 'Add, edit, search and delete contacts, mark Favorites and Emergency contacts, with regex validation for Arabic and English names and Egyptian mobile numbers.',
    tech: ['JavaScript', 'Bootstrap 5', 'LocalStorage', 'SweetAlert2'],
    live: 'https://ahmedhossam231169.github.io/ContactHub/',
    github: 'https://github.com/ahmedhossam231169/ContactHub',
  },
]

export default function ProjectsPage() {
  const head = useRef(null)
  const track = useRef(null)
  const counter = useRef(null)
  const list = useRef(null)

  useEffect(() => {
    document.title = 'Projects — Ahmed Hossam'
  }, [])

  // Page header: the same masked line reveal the other section headings use.
  useGsap(
    ({ motion }) => {
      if (!motion) return
      const title = head.current.querySelector('[data-index-title]')
      lineReveal(title, { stagger: 0.12 })
      metaReveal(head.current.querySelectorAll('[data-index-meta]'), {
        trigger: title,
        start: 'top 75%',
        delay: 0.35,
      })
    },
    head,
  )

  // Flagship panels: the work section's own choreography, untouched.
  useGsap(
    ({ desktop, motion }) => {
      if (!motion) return
      if (desktop) return workHorizontal(track.current, counter.current)
      workVertical(track.current, counter.current)
    },
    track,
  )

  // Vertical layout: the spine starts at the first panel.
  useLayoutEffect(() => {
    const t = track.current.querySelector('[data-work-track]')
    const first = t.querySelector('[data-panel]')
    const set = () => t.style.setProperty('--bus-top', `${first.offsetTop + 8}px`)
    const ro = new ResizeObserver(set)
    ro.observe(t)
    set()
    return () => ro.disconnect()
  }, [])

  // Smaller repos: hairline rows, revealed the way Journey rows are.
  useGsap(
    ({ motion }) => {
      if (!motion) return
      lineReveal(list.current.querySelector('[data-repos-heading]'))
      list.current.querySelectorAll('[data-repo-row]').forEach((row) => {
        lineReveal(row.querySelector('[data-repo-title]'), { trigger: row, start: 'top 82%' })
        metaReveal(row.querySelectorAll('[data-repo-meta]'), { trigger: row, start: 'top 82%', delay: 0.15 })
      })
    },
    list,
  )

  const total = main.length

  return (
    <div>
      {/* ── page header ─────────────────────────────────────────── */}
      <section
        ref={head}
        data-section="work"
        tabIndex={-1}
        aria-labelledby="index-title"
        className="gutter relative pt-[calc(var(--nav-h)+14vh)] outline-none"
      >
        <div aria-hidden="true" className="grid-overlay absolute inset-0 opacity-40" />

        <div className="relative">
          <SectionLabel index="03" title="Work" meta={`Full index · ${String(total + smaller.length).padStart(2, '0')}`} />

          <h1
            id="index-title"
            data-index-title
            className="display mt-14 text-[clamp(2.75rem,9vw,9rem)]"
          >
            Every
            <br />
            <span className="font-light">project.</span>
          </h1>

          <div className="mt-12 grid gap-8 md:grid-cols-12">
            <p data-index-meta className="max-w-[46ch] text-[15px] leading-relaxed text-mute md:col-span-5">
              The three flagship builds keep their panels. Everything else follows as a plain index, because a small
              repo deserves the same honesty as a large one: what it does, what it is made of, and where to open it.
            </p>
            <p data-index-meta className="meta max-w-[34ch] leading-relaxed text-dim md:col-span-3 md:col-start-7">
              {String(total).padStart(2, '0')} flagship · {String(smaller.length).padStart(2, '0')} smaller builds
            </p>
            <p data-index-meta className="meta md:col-span-2 md:col-start-11 md:text-right">
              <a
                href="https://github.com/ahmedhossam231169"
                target="_blank"
                rel="noreferrer"
                data-cursor="link"
                className="group inline-flex items-center gap-2 py-2 text-mute transition-colors hover:text-fg"
              >
                All repos
                <span aria-hidden="true" className="text-accent">
                  ↗
                </span>
                <span className="sr-only">(GitHub, opens in new tab)</span>
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ── 01: flagship panels (same track as the home page) ───── */}
      <section ref={track} aria-label="Flagship projects" className="relative">
        <div data-work-pin className="work-pin">
          <div className="work-header gutter">
            <SectionLabel
              index="01"
              title="Flagship"
              meta={
                <span className="tabular-nums" aria-hidden="true">
                  <span ref={counter} className="text-fg">
                    00
                  </span>{' '}
                  / {String(total).padStart(2, '0')}
                </span>
              }
            />
          </div>

          <div data-work-track className="work-track">
            <div aria-hidden="true" className="work-bus">
              <div data-work-fill className="work-bus-fill">
                <span className="work-bus-head" />
              </div>
            </div>

            {main.map((p) => (
              <ProjectPanel key={p.index} project={p} total={total} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 02: the smaller builds ──────────────────────────────── */}
      <section
        ref={list}
        data-section="journey"
        tabIndex={-1}
        aria-labelledby="repos-title"
        className="gutter relative py-[14vh] outline-none"
      >
        <SectionLabel index="02" title="Smaller builds" meta={`${String(smaller.length).padStart(2, '0')} repos`} />

        <h2
          id="repos-title"
          data-repos-heading
          className="mt-14 text-[clamp(2rem,4.2vw,4rem)] leading-[0.95] font-medium tracking-[-0.045em] uppercase"
        >
          The rest of
          <br />
          <span className="font-light text-mute">the index.</span>
        </h2>

        <ol className="mt-16 border-b border-line">
          {smaller.map((p, i) => {
            const primary = p.live || p.github
            return (
              <li
                key={p.name}
                data-repo-row
                className="grid gap-5 border-t border-line py-8 md:grid-cols-12 md:gap-8 md:py-10"
              >
                <p data-repo-meta className="meta self-start text-dim md:col-span-1 md:pt-2">
                  {String(i + 1).padStart(2, '0')}
                </p>

                <div className="md:col-span-6">
                  <h3
                    data-repo-title
                    className="text-[clamp(1.5rem,2.6vw,2.5rem)] leading-[1.05] font-medium tracking-[-0.035em]"
                  >
                    <a
                      href={primary}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="link"
                      className="group inline-flex items-baseline gap-3"
                    >
                      <span className="relative">
                        {p.name}
                        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                      </span>
                      <span aria-hidden="true" className="text-[0.5em] text-accent">
                        ↗
                      </span>
                      <span className="sr-only">(opens in new tab)</span>
                    </a>
                  </h3>
                  <p data-repo-meta className="meta mt-3 text-mute">
                    {p.type}
                  </p>
                  <p data-repo-meta className="mt-4 max-w-[56ch] text-[15px] leading-relaxed text-mute">
                    {p.line}
                  </p>
                </div>

                <ul
                  data-repo-meta
                  aria-label="Technologies"
                  className="meta flex flex-wrap gap-x-3 gap-y-1 self-start text-mute md:col-span-3 md:pt-2"
                >
                  {p.tech.map((t, j) => (
                    <li key={t}>
                      {j > 0 && (
                        <span aria-hidden="true" className="mr-3 text-dim">
                          /
                        </span>
                      )}
                      {t}
                    </li>
                  ))}
                </ul>

                <div data-repo-meta className="meta flex gap-6 self-start md:col-span-2 md:justify-end md:pt-1">
                  {p.live && <RowLink href={p.live}>Live</RowLink>}
                  {p.github && <RowLink href={p.github}>Repo</RowLink>}
                </div>
              </li>
            )
          })}
        </ol>

        <footer className="meta mt-16 flex flex-col gap-6 border-t border-line pt-6 text-dim md:flex-row md:items-center md:justify-between">
          <p>
            {String(total + smaller.length).padStart(2, '0')} projects · Alexandria, EG
          </p>
          <p className="flex gap-6">
            <a href="/" data-cursor="link" className="py-2 text-mute transition-colors hover:text-fg">
              ← Back to the site
            </a>
            <a href="/#contact" data-cursor="link" className="py-2 text-mute transition-colors hover:text-fg">
              Contact
            </a>
          </p>
        </footer>
      </section>
    </div>
  )
}

function RowLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      data-cursor="link"
      className="group inline-flex items-center gap-2 py-2 text-mute transition-colors hover:text-fg"
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-x-100 group-focus-visible:scale-x-100" />
      </span>
      <span aria-hidden="true" className="text-accent">
        ↗
      </span>
      <span className="sr-only">(opens in new tab)</span>
    </a>
  )
}
