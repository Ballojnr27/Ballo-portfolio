import { useEffect, useState } from 'react'
import { ArrowDown, Download } from 'lucide-react'
import { GithubIcon, LinkedinIcon, XIcon } from './BrandIcons.jsx'
import Reveal from './Reveal.jsx'
import { CV, PROFILE, SOCIALS } from '../data/portfolio.js'

const ROLES = [
  'Backend Software Engineer',
  'PHP & Laravel Developer',
  'RESTful API Architect',
  'MySQL Database Optimizer',
  'Computer Science & Coding Educator',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = ROLES[roleIndex]
    let pauseTimer

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          const nextText = currentRole.slice(0, displayText.length + 1)
          setDisplayText(nextText)

          if (nextText.length === currentRole.length) {
            pauseTimer = setTimeout(() => setIsDeleting(true), 1800)
          }
        } else {
          const nextText = currentRole.slice(0, displayText.length - 1)
          setDisplayText(nextText)

          if (nextText.length === 0) {
            setIsDeleting(false)
            setRoleIndex((prev) => (prev + 1) % ROLES.length)
          }
        }
      },
      isDeleting ? 45 : 90,
    )

    return () => {
      clearTimeout(timeout)
      clearTimeout(pauseTimer)
    }
  }, [displayText, isDeleting, roleIndex])

  return (
    <section id="top" className="relative flex min-h-dvh items-center overflow-hidden pt-16 pb-20">
      {/* Subtle electric-blue glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(45rem_30rem_at_70%_20%,rgba(37,99,235,0.08),transparent),radial-gradient(35rem_25rem_at_15%_80%,rgba(37,99,235,0.06),transparent)] dark:bg-[radial-gradient(45rem_30rem_at_70%_20%,rgba(59,130,246,0.12),transparent),radial-gradient(35rem_25rem_at_15%_80%,rgba(59,130,246,0.09),transparent)]"
      />

      <div className="section relative">
        <div className="flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            {/* Availability badge */}
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 animate-ping-soft" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Open to Full-Time, Remote, &amp; Freelance Opportunities
              </span>
            </Reveal>

            <Reveal delay={100}>
              <p className="mt-8 font-mono text-sm font-medium text-blue-600 dark:text-blue-400">
                Hello, I&apos;m
              </p>
            </Reveal>

            <Reveal delay={180}>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
                {PROFILE.name}
              </h1>
            </Reveal>

            <Reveal delay={260}>
              <h2 className="mt-4 min-h-[2.25rem] sm:min-h-[2.5rem] text-2xl font-bold text-blue-600 sm:text-3xl dark:text-blue-400">
                {displayText}
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-[0.9em] w-[3px] align-middle bg-blue-600 dark:bg-blue-400 animate-pulse"
                />
              </h2>
            </Reveal>

            <Reveal delay={340}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
                First Class Computer Science graduate with 3+ years of hands-on experience building
                secure, scalable web applications and APIs with PHP and Laravel — and a passion for
                teaching the next generation of developers.
              </p>
            </Reveal>

            <Reveal delay={420}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all motion-safe:hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-600/30 dark:bg-blue-500 dark:shadow-blue-500/25 dark:hover:bg-blue-400"
                >
                  View Projects
                  <ArrowDown className="h-4 w-4" />
                </a>
                <a
                  href={CV.src}
                  download={CV.downloadAs}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-all motion-safe:hover:-translate-y-0.5 hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
                <a
                  href={SOCIALS.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-600 transition-all motion-safe:hover:-translate-y-0.5 hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400"
                >
                  <GithubIcon className="h-5 w-5" />
                </a>
                <a
                  href={SOCIALS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-600 transition-all motion-safe:hover:-translate-y-0.5 hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400"
                >
                  <LinkedinIcon className="h-5 w-5" />
                </a>
                <a
                  href={SOCIALS.x}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X (Twitter) profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-600 transition-all motion-safe:hover:-translate-y-0.5 hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400"
                >
                  <XIcon className="h-5 w-5" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Terminal-style signature card */}
          <Reveal delay={500} className="w-full max-w-sm lg:w-auto">
            <div className="card overflow-hidden font-mono text-sm shadow-xl shadow-blue-600/5 dark:shadow-blue-500/5">
              <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/60">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
                <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">backend-dev</span>
              </div>
              <div className="space-y-2 px-5 py-5">
                <p className="text-slate-500 dark:text-slate-400">
                  <span className="text-blue-600 dark:text-blue-400">$</span> whoami
                </p>
                <p className="text-slate-800 dark:text-slate-100">{PROFILE.rolePrimary}</p>
                <p className="text-slate-500 dark:text-slate-400">
                  <span className="text-blue-600 dark:text-blue-400">$</span> stack --list
                </p>
                <p className="text-emerald-600 dark:text-emerald-400">
                  [ &quot;PHP&quot;, &quot;Laravel&quot;, &quot;MySQL&quot;, &quot;REST APIs&quot; ]
                </p>
                <p className="text-slate-500 dark:text-slate-400">
                  <span className="text-blue-600 dark:text-blue-400">$</span> status
                </p>
                <p className="text-emerald-600 dark:text-emerald-400">
                  ● available for opportunities
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
