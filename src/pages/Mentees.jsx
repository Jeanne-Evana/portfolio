import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'

/* ────────────────────────────────────────────────
   EDIT HERE: quotes, programmes and mentees.
   • programmes with soon: true show a "stay tuned" note
     (add href to link them to a page)
   • mentee.program must match a programme id
   • status: 'completed' or 'ongoing'
   • mentees are shown in the order listed here
──────────────────────────────────────────────── */

const quotes = [
  '“Working with you made me start taking myself very seriously.”',
  '“Your guidance was invaluable and you always are so supportive.”',
]

const programs = [
  { id: 'aixbio', label: 'AIxBio Africa', soon: false },
  { id: 'nous', label: 'Nous (AIxPhilo)', soon: false },
  {
    id: 'builders',
    label: 'AI Safety for Builders',
    soon: true,
    note: 'A mentored project on cognitive sovereignty, starting in December 2026.',
    href: 'https://aisafety.builders/mentors/jeanne-v',
    linkLabel: 'See the project',
  },
  {
    id: 'mercial',
    label: 'Mercial Fellowship',
    soon: true,
    note: 'Work on the Taiwan Question is being drafted as we speak.',
    href: 'https://mercial.uk/fellowship.html',
    linkLabel: 'See the project',
  },
]

const mentees = [
  {
    name: 'Raghav Tyagi',
    program: 'nous',
    status: 'completed',
    year: 'Capstone Project 2026',
    project: 'What Kind of Knowing Does AI Encourage?',
    desc: 'A reflective essay on how AI, as a medium, may quietly change what it means to know something at all, and on the risk of an intellectual monoculture in which minds fed ready-made answers lose their appetite for questions.',
    href: 'https://raghavty.substack.com/p/what-kind-of-epistemology-does-genai',
  },
  {
    name: 'Frances Chinaza Agba',
    program: 'aixbio',
    status: 'completed',
    year: 'Pilot Cohort 2026',
    project: 'When Answering Is Not Enough',
    desc: 'Do frontier models stay safe and useful when facing public-health questions in Nigerian Pidgin, Yorùbá and Igbo rather than English? Across 1,080 responses, almost nothing was refused, yet 79 failures were recorded, a gap that refusal-only testing would never see.',
    href: 'https://aixbioafrica.org/publications/when-answering-is-not-enough',
  },
  {
    name: 'Tegan Jegede',
    program: 'aixbio',
    status: 'completed',
    year: 'Pilot Cohort 2026',
    project: 'Evaluating Confidence and Policy Collapse in Multimodal Agents',
    desc: 'How well does a medical AI know when it is wrong? Testing LLaVA-1.5-7B on African clinical questions and degraded medical images, this project found striking overconfidence and a model that never once chose to abstain. A case for locally grounded evaluation.',
    href: 'https://aixbioafrica.org/publications/evaluating-confidence-and-policy-collapse-in-multimodal-agents-towards-robust-auditing-standards-for-african-healthcare',
  },
]

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sea-deep dark:focus-visible:outline-sand'

export default function Mentees() {
  const [filter, setFilter] = useState('all')

  const visible = mentees.filter((m) => filter === 'all' || m.program === filter)
  const labelFor = (id) => programs.find((p) => p.id === id)?.label
  const selected = programs.find((p) => p.id === filter)
  const upcoming = programs.filter((p) => p.soon)

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <SectionHeading
        eyebrow="Mentorship"
        title="Mentees & their work"
        subtitle="Projects by the researchers I have had the pleasure of guiding. Each one is theirs; I only held the lantern."
      />

      {/* Words from former fellows */}
      <section aria-label="Words from former fellows" className="grid md:grid-cols-2 gap-6 mb-14">
        {quotes.map((q) => (
          <figure
            key={q}
            className="m-0 p-6 rounded-sm border border-themed border-l-2 border-l-sea-deep dark:border-l-sand"
            style={{ backgroundColor: 'var(--card-bg)' }}
          >
            <blockquote className="m-0 font-serif italic text-lg leading-relaxed text-themed-primary">
              {q}
            </blockquote>
            <figcaption className="mt-3 text-xs uppercase tracking-wider text-sand-deep dark:text-sand/80">
              A former fellow
            </figcaption>
          </figure>
        ))}
      </section>

      <div role="group" aria-label="Filter mentees by programme" className="flex flex-wrap gap-2 mb-3">
        {[{ id: 'all', label: 'All' }, ...programs].map(({ id, label }) => {
          const active = filter === id
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(id)}
              className={`px-4 py-2 min-h-[44px] rounded-full border text-sm font-medium transition-colors ${focusRing} ${
                active ? 'border-transparent' : 'border-themed-strong text-themed-muted hover:text-themed-primary'
              }`}
              style={
                active
                  ? { backgroundColor: 'var(--btn-primary-bg)', color: 'var(--btn-primary-text)' }
                  : undefined
              }
            >
              {label}
            </button>
          )
        })}
      </div>

      <p aria-live="polite" className="text-sm text-themed-muted italic font-serif mb-8">
        {visible.length === 1 ? '1 mentee shown' : `${visible.length} mentees shown`}
      </p>

      {visible.length > 0 && (
        <ul className="grid md:grid-cols-2 gap-6 list-none p-0">
          {visible.map(({ name, program, status, year, project, desc, href }) => (
            <li key={name}>
              <article
                className="h-full p-7 rounded-sm border border-themed relative"
                style={{ backgroundColor: 'var(--card-bg)' }}
              >
                <p className="text-xs uppercase tracking-wider text-sand-deep dark:text-sand/80 mb-4">
                  {labelFor(program)}
                </p>

                <h2 className="font-serif text-xl text-themed-primary mb-1">{name}</h2>
                <p className="text-sm text-themed-muted italic font-serif mb-4">
                  {status === 'completed' ? 'Completed' : 'In progress'} · {year}
                </p>

                <h3 className="font-serif text-lg text-themed-primary mb-2">{project}</h3>
                <p className="text-sm text-themed-muted leading-relaxed mb-5">{desc}</p>

                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-block text-sm text-sea-deep dark:text-sand underline underline-offset-4 ${focusRing}`}
                >
                  Read the work →
                  <span className="sr-only"> by {name} (opens in a new tab)</span>
                </a>
              </article>
            </li>
          ))}
        </ul>
      )}

      {/* Stay tuned */}
      {filter === 'all' ? (
        <section className="mt-12 border-t border-themed pt-8" aria-labelledby="soon-heading">
          <h2 id="soon-heading" className="font-serif text-xl text-themed-primary mb-2">
            Coming soon
          </h2>
          <p className="text-sm text-themed-muted mb-4 font-serif italic">
            New mentees are joining across these programmes. Their work will appear here.
          </p>
          <ul className="flex flex-wrap gap-2 list-none p-0">
            {upcoming.map(({ id, label, href }) => (
              <li key={id}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-block px-4 py-2 rounded-full border border-dashed border-themed-strong text-sm text-sea-deep dark:text-sand underline underline-offset-4 ${focusRing}`}
                  >
                    {label} →
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <span className="inline-block px-4 py-2 rounded-full border border-dashed border-themed-strong text-sm text-themed-muted">
                    {label}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      ) : (
        selected?.soon && (
          <div
            className="p-8 rounded-sm border border-dashed border-themed-strong text-center"
            style={{ backgroundColor: 'var(--card-bg)' }}
          >
            <p className="font-serif text-xl text-themed-primary mb-2">Coming soon</p>
            <p className="font-serif italic text-themed-muted mx-auto">{selected.note}</p>
            {selected.href && (
              <a
                href={selected.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-block mt-4 text-sm text-sea-deep dark:text-sand underline underline-offset-4 ${focusRing}`}
              >
                {selected.linkLabel || 'Learn more'} →
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        )
      )}
    </div>
  )
}