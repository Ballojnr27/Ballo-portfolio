import { Heart } from 'lucide-react'
import { GithubIcon, LinkedinIcon, XIcon } from './BrandIcons.jsx'
import { PROFILE, SOCIALS } from '../data/portfolio.js'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 font-mono text-xs font-bold text-white dark:bg-blue-500">
            {PROFILE.initials}
          </span>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            © 2026 {PROFILE.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={SOCIALS.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="text-slate-400 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
          >
            <GithubIcon className="h-5 w-5" />
          </a>
          <a
            href={SOCIALS.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="text-slate-400 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
          >
            <LinkedinIcon className="h-5 w-5" />
          </a>
          <a
            href={SOCIALS.x}
            target="_blank"
            rel="noreferrer"
            aria-label="X (Twitter) profile"
            className="text-slate-400 transition-colors hover:text-blue-600 dark:hover:text-blue-400"
          >
            <XIcon className="h-5 w-5" />
          </a>
          <span className="hidden items-center gap-1 text-xs text-slate-400 sm:flex dark:text-slate-500">
            Built with <Heart className="h-3.5 w-3.5 fill-red-500 text-red-500" /> using React,
            Tailwind &amp; Laravel
          </span>
        </div>
      </div>
    </footer>
  )
}
