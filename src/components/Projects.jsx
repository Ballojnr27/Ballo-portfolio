import { ExternalLink, ShoppingCart, CloudSun } from 'lucide-react'
import { GithubIcon } from './BrandIcons.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const PROJECTS = [
  {
    icon: ShoppingCart,
    title: 'Footwear E-commerce Website',
    description:
      'Full-featured online store with user registration, category browsing, cart management and profile management. Includes an admin panel, Laravel Breeze authentication and Paystack test-mode checkout.',
    tech: ['Laravel', 'PHP', 'Bootstrap', 'JavaScript'],
    links: {
      live: 'https://delightfootwears.onrender.com',
      code: 'https://github.com/Ballojnr27/ecommerce_site',
    },
  },
  {
    icon: CloudSun,
    title: 'Weather Checker Web App',
    description:
      'Authenticated application enabling users to search any city worldwide and view real-time weather conditions, featuring robust input validation and user-friendly error handling.',
    tech: ['Laravel', 'Tailwind CSS', 'OpenWeatherMap API'],
    links: {
      code: 'https://github.com/Ballojnr27/laravel-weather-app',
    },
  },
]

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20">
      <div className="section">
        <SectionHeading
          eyebrow="03. Projects"
          title="Featured projects"
          subtitle="Production-style applications built with Laravel — from a complete e-commerce flow to a validated third-party API integration."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {PROJECTS.map(({ icon: Icon, title, description, tech, links }, index) => (
            <Reveal key={title} delay={index * 120}>
              <article className="card card-hover group flex h-full flex-col p-7">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-500/15 dark:text-blue-400 dark:group-hover:bg-blue-500 dark:group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex items-center gap-1">
                    {links.live && (
                      <a
                        href={links.live}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${title} — live demo`}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-600/10 dark:text-blue-400 dark:hover:bg-blue-500/15"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live
                      </a>
                    )}
                    <a
                      href={links.code}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${title} — GitHub repository`}
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <GithubIcon className="h-4 w-4" />
                      Code
                    </a>
                  </div>
                </div>

                <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">
                  {title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {description}
                </p>

                <footer className="mt-5 flex flex-wrap gap-2 border-t border-slate-200 pt-5 dark:border-slate-800">
                  {tech.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </footer>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-10 text-center text-sm text-slate-500 dark:text-slate-400">
            Want to see more? Browse everything on{' '}
            <a
              href="https://github.com/Ballojnr27"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-blue-600 underline-offset-4 hover:underline dark:text-blue-400"
            >
              GitHub →
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
