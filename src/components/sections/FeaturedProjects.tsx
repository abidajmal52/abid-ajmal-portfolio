import TechBackground from '../ui/TechBackground'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../../data/projects'

function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[number] | null
  >(null)

  const featuredProjects = projects.filter((project) => project.featured)
  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-[var(--border)]"
    >
    <TechBackground />
      <div className="relative z-10 container-main section-padding">
        {/* Section heading */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--text-secondary)]" />

            <p className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--text-secondary)] sm:text-sm">
              Featured Projects
            </p>
          </div>

          <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            Completed projects
            <br />
            <span className="text-gradient">At a glance.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--text-secondary)] sm:text-lg">
            A selection of projects where I have applied programming concepts,
            software engineering practices, and modern technologies to
            solve practical problems.
          </p>
        </div>

        {/* Projects */}
        <div className="mt-16 grid gap-6">
          {featuredProjects.map((project, index) => (
            <motion.article
  key={project.title}
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  whileHover={{ y: -4 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{
    duration: 0.5,
    delay: index * 0.08,
    ease: 'easeOut',
  }}
  
              className="group relative overflow-hidden rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-6 transition-all duration-300 hover:border-[var(--text-secondary)] sm:p-8 lg:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                {/* Project information */}
                <div>
                  {/* Number + category */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-medium tracking-[0.2em] text-[var(--text-secondary)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="h-px w-6 bg-[var(--border-light)]" />

                    <span className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                      {project.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-[var(--border-light)] px-3 py-1.5 text-xs text-[var(--text-secondary)] transition-colors duration-300 hover:border-[var(--text-secondary)] hover:text-[var(--text-primary)] sm:text-sm"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project actions */}
                <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                  {/* Show Details */}
                 <button
  type="button"
  onClick={() => setSelectedProject(project)}
  className="inline-flex items-center rounded-full border border-[var(--border-light)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-all duration-300 hover:border-[var(--text-secondary)] hover:bg-[var(--surface-light)]"
>
  Show Details
</button>

                  {/* Live Project */}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} live project`}
                      className="group/link inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-all duration-300 hover:bg-neutral-200"
                    >
                      Live Project
                      <ArrowUpRight
                        size={17}
                        className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                      />
                    </a>
                  )}

                  {/* Source Code / Client Repo */}
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} ${project.repoLabel ?? 'Source Code'}`}
                      className="inline-flex items-center rounded-full border border-[var(--border-light)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-all duration-300 hover:border-[var(--text-secondary)]"
                    >
                      {project.repoLabel ?? 'Source Code'}
                    </a>
                  )}
                </div>
              </div>

              {/* Hover accent */}
              <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-[var(--text-secondary)] opacity-30 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.article>
          ))}
        </div>
      </div>
{selectedProject && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
    onClick={() => setSelectedProject(null)}
  >
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-details-title"
      className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] shadow-2xl"
      onClick={(event) => event.stopPropagation()}
    >
      {/* Close button */}
      <button
        type="button"
        onClick={() => setSelectedProject(null)}
        aria-label="Close project details"
        className="absolute right-5 top-5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-light)] text-lg text-[var(--text-secondary)] transition-all duration-300 hover:border-[var(--text-secondary)] hover:bg-[var(--surface-light)] hover:text-[var(--text-primary)]"
      >
        ×
      </button>

      <div className="p-6 sm:p-8 lg:p-10">
        {/* Header */}
        <div className="border-b border-[var(--border-light)] pb-8">
          <div className="flex flex-wrap items-center gap-3 pr-12">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--text-secondary)]">
              {selectedProject.category}
            </span>

            <span className="h-px w-6 bg-[var(--border-light)]" />

            <span className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Project Details
            </span>
          </div>

          <h3
            id="project-details-title"
            className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            {selectedProject.title}
          </h3>

          <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
            {selectedProject.description}
          </p>
        </div>

        {/* Details */}
        <div className="grid gap-10 py-8 lg:grid-cols-[1fr_280px]">
          {/* Overview */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--text-primary)]">
              Overview
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-8 text-[var(--text-secondary)] sm:text-base">
              {selectedProject.details}
            </p>
          </div>

          {/* Technologies */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--text-primary)]">
              Technologies
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {selectedProject.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-[var(--border-light)] px-3 py-1.5 text-xs text-[var(--text-secondary)] transition-colors duration-300 hover:border-[var(--text-secondary)] hover:text-[var(--text-primary)] sm:text-sm"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-light)] pt-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
            Explore this project
          </p>

          <div className="flex flex-wrap gap-3">
            {selectedProject.live && (
              <a
                href={selectedProject.live}
                target="_blank"
                rel="noreferrer"
                className="group/link inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-colors duration-300 hover:bg-neutral-200"
              >
                Live Project
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                />
              </a>
            )}

            {selectedProject.repo && (
              <a
                href={selectedProject.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-full border border-[var(--border-light)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--text-secondary)]"
              >
                {selectedProject.repoLabel ?? 'Source Code'}
              </a>
            )}

            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="inline-flex items-center rounded-full border border-[var(--border-light)] px-5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-300 hover:border-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
)}
    </section>
  )
}

export default FeaturedProjects