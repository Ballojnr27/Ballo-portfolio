import { BookOpenCheck, Code2, GraduationCap, ServerCog } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const HIGHLIGHTS = [
  {
    icon: ServerCog,
    title: 'Backend Engineering',
    text: "Designing secure, scalable server-side systems at Atom's Hub Technologies — from logistics platforms serving 500+ users to hardended REST APIs.",
  },
  {
    icon: Code2,
    title: 'Clean, Tested Code',
    text: 'Laravel-first development with rigorous validation, proper error handling and optimised MySQL queries that keep response times low.',
  },
  {
    icon: GraduationCap,
    title: 'CS Instruction',
    text: 'Teaching programming fundamentals with a structured, metrics-focused curriculum that tracks student progress from basics to real projects.',
  },
  {
    icon: BookOpenCheck,
    title: 'Coding Mentorship',
    text: 'Mentoring aspiring developers through code reviews, pairing sessions and guided debugging — turning theory into employable skills.',
  },
]

export default function About() {
  return (
    <section id="about" className="scroll-mt-20">
      <div className="section">
        <SectionHeading
          eyebrow="01. About"
          title="Engineer by profession, educator by passion"
          subtitle="A First Class Computer Science graduate who builds reliable backend systems by day and teaches computer science fundamentals with the same rigour."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 100}>
              <div className="card card-hover group h-full p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-500/15 dark:text-blue-400 dark:group-hover:bg-blue-500 dark:group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
