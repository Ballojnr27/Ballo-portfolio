import { Building2, Presentation, Users } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const ENGINEERING_POINTS = [
  'Delivered logistics platforms serving 500+ users, with role-based access and reliable order workflows.',
  'Integrated Paystack payment gateway for secure, seamless checkout and transaction verification.',
  'Optimised MySQL queries and indexes, cutting page load and reporting times on large datasets.',
  'Built bulk import/export pipelines with Laravel Excel, streamlining data-heavy admin operations.',
]

const MENTORING_POINTS = [
  'Teach programming fundamentals (logic, OOP, databases, APIs) with a structured, metrics-focused curriculum.',
  'Track learner progress through assessments and project milestones — measurable outcomes, not guesswork.',
  'Run code reviews and pairing sessions that bridge the gap between classroom theory and production code.',
  'Guide students through building and shipping their first real web applications, end to end.',
]

export default function Experience() {
  return (
    <section id="experience" className="bg-slate-100/60 dark:bg-slate-900/40">
      <div className="section">
        <SectionHeading
          eyebrow="02. Experience & Mentoring"
          title="Where engineering meets teaching"
          subtitle="Professional backend delivery at Atom's Hub Technologies, blended with a genuine commitment to computer science instruction and mentorship."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Engineering */}
          <Reveal>
            <article className="card h-full p-7">
              <header className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/25 dark:bg-blue-500 dark:shadow-blue-500/25">
                  <Building2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    Backend Software Engineer
                  </h3>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    Atom&apos;s Hub Technologies
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                    PHP · Laravel · MySQL · Paystack
                  </p>
                </div>
              </header>
              <ul className="mt-6 space-y-3">
                {ENGINEERING_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-500" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {/* Teaching & mentoring */}
          <Reveal delay={120}>
            <article className="card h-full p-7">
              <header className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/25 dark:bg-blue-500 dark:shadow-blue-500/25">
                  <Presentation className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    Computer Science Educator &amp; Mentor
                  </h3>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    Instruction · Curriculum Design · Mentorship
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                    Fundamentals · OOP · Databases · Web Dev
                  </p>
                </div>
              </header>
              <ul className="mt-6 space-y-3">
                {MENTORING_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-500" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center gap-2 rounded-xl bg-blue-600/5 px-4 py-3 text-xs font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                <Users className="h-4 w-4 shrink-0" />
                <span>
                  Teaching philosophy: explain it simply, measure it honestly, build it for real.
                </span>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
