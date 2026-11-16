import {
  Braces,
  Database,
  Gauge,
  Plug,
  Server,
  Wrench,
} from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const SKILL_GROUPS = [
  {
    icon: Braces,
    title: 'Languages',
    skills: ['PHP', 'JavaScript'],
  },
  {
    icon: Server,
    title: 'Backend & APIs',
    skills: ['Laravel', 'RESTful APIs', 'API Documentation', 'Laravel Breeze', 'Laravel Excel'],
  },
  {
    icon: Database,
    title: 'Databases',
    skills: ['MySQL (Query Optimization)'],
  },
  {
    icon: Wrench,
    title: 'Tools & DevOps',
    skills: ['Git', 'GitHub', 'Postman', 'Render'],
  },
  {
    icon: Gauge,
    title: 'Frontend',
    skills: ['HTML', 'CSS', 'Bootstrap', 'Tailwind CSS'],
  },
  {
    icon: Plug,
    title: 'Integrations',
    skills: ['Paystack', 'OpenWeatherMap API'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 bg-slate-100/60 dark:bg-slate-900/40">
      <div className="section">
        <SectionHeading
          eyebrow="04. Skills"
          title="Technical skills matrix"
          subtitle="The stack I use to ship secure backend systems — and to teach software engineering fundamentals."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map(({ icon: Icon, title, skills }, index) => (
            <Reveal key={title} delay={index * 80}>
              <div className="card card-hover h-full p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-900 dark:text-white">
                    {title}
                  </h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li key={skill} className="chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
