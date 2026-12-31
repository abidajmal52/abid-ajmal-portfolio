import TechBackground from '../ui/TechBackground'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Images,
  Maximize2,
  Users,
  X,
} from 'lucide-react'
import { projects } from '../../data/projects'

function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[number] | null
  >(null)
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [showMore, setShowMore] = useState(false)

  const featuredProjects = projects.filter((project) => project.featured)
  const moreProjects = projects.filter((project) => !project.featured)
  const visibleProjects = showMore
    ? [...featuredProjects, ...moreProjects]
    : featuredProjects
  const selectedImages = selectedProject?.images ?? []
  const activeImage = selectedImages[activeImageIndex] ?? selectedImages[0]

  const openProjectDetails = (project: (typeof projects)[number]) => {
    setActiveImageIndex(0)
    setSelectedProject(project)
  }

  useEffect(() => {
    if (!selectedProject) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
      } else if (
        event.key === 'ArrowRight' &&
        selectedProject.images &&
        selectedProject.images.length > 1
      ) {
        setActiveImageIndex(
          (current) => (current + 1) % selectedProject.images!.length,
        )
      } else if (
        event.key === 'ArrowLeft' &&
        selectedProject.images &&
        selectedProject.images.length > 1
      ) {
        setActiveImageIndex(
          (current) =>
            (current - 1 + selectedProject.images!.length) %
            selectedProject.images!.length,
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedProject])

  const showPreviousImage = () => {
    if (selectedImages.length <= 1) return
    setActiveImageIndex(
      (current) => (current - 1 + selectedImages.length) % selectedImages.length,
    )
  }

  const showNextImage = () => {
    if (selectedImages.length <= 1) return
    setActiveImageIndex((current) => (current + 1) % selectedImages.length)
  }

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
            software engineering practices, and modern technologies to solve
            practical problems.
          </p>
        </div>

        {/* Projects */}
        <div className="mt-16 grid gap-6">
          {visibleProjects.map((project, index) => {
            const coverImage = project.images?.[0]

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.08, 0.32),
                  ease: 'easeOut',
                }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-6 transition-all duration-300 hover:border-[var(--text-secondary)] sm:p-8 lg:p-10"
              >
                <div
                  className={
                    coverImage
                      ? 'grid gap-8 lg:grid-cols-[1fr_320px] lg:items-center'
                      : 'grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end'
                  }
                >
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

                    {/* Actions under text when cover image is shown */}
                    {coverImage && (
                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => openProjectDetails(project)}
                          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-all duration-300 hover:border-[var(--text-secondary)] hover:bg-[var(--surface-light)]"
                        >
                          Show Details
                        </button>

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
                    )}
                  </div>

                  {/* Cover preview (when images exist) or inline actions */}
                  {coverImage ? (
                    <button
                      type="button"
                      onClick={() => openProjectDetails(project)}
                      aria-label={`View ${project.title} screenshots and details`}
                      className="group/thumb relative overflow-hidden rounded-xl border border-[var(--border-light)] bg-[#0a0a0a] text-left transition-all duration-300 hover:border-[var(--text-secondary)]"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={coverImage.src}
                          alt={coverImage.alt}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/thumb:scale-105"
                        />
                      </div>

                      <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--surface-light)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
                        <span className="inline-flex items-center gap-1.5">
                          <Images size={13} />
                          {project.images!.length} screenshots
                        </span>
                        <span className="text-[var(--text-primary)] transition-transform duration-300 group-hover/thumb:translate-x-0.5">
                          View →
                        </span>
                      </div>
                    </button>
                  ) : (
                    <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                      <button
                        type="button"
                        onClick={() => openProjectDetails(project)}
                        className="inline-flex items-center rounded-full border border-[var(--border-light)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-all duration-300 hover:border-[var(--text-secondary)] hover:bg-[var(--surface-light)]"
                      >
                        Show Details
                      </button>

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
                  )}
                </div>

                {/* Hover accent */}
                <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-[var(--text-secondary)] opacity-30 transition-opacity duration-300 group-hover:opacity-100" />
              </motion.article>
            )
          })}
        </div>

        {/* Show More / Show Less toggle */}
        {moreProjects.length > 0 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowMore((current) => !current)}
              aria-expanded={showMore}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--surface)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition-all duration-300 hover:border-[var(--text-secondary)] hover:bg-[var(--surface-light)]"
            >
              {showMore ? (
                <>
                  Show Less Projects
                  <ChevronUp size={16} />
                </>
              ) : (
                <>
                  Show More Projects ({moreProjects.length})
                  <ChevronDown size={16} />
                </>
              )}
            </button>
          </div>
        )}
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
              className="absolute right-5 top-5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-light)] bg-[var(--surface)]/90 text-[var(--text-secondary)] transition-all duration-300 hover:border-[var(--text-secondary)] hover:bg-[var(--surface-light)] hover:text-[var(--text-primary)]"
            >
              <X size={18} />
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
                  className="mt-5 pr-10 text-3xl font-bold tracking-tight sm:text-4xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
                  {selectedProject.description}
                </p>
              </div>

              {/* Screenshot Gallery */}
              {activeImage && (
                <div className="border-b border-[var(--border-light)] py-8">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--text-primary)]">
                      Screenshots & Visuals
                    </p>
                    <div className="flex items-center gap-3">
                      <span className="text-xs tracking-[0.15em] text-[var(--text-muted)]">
                        {activeImageIndex + 1} / {selectedImages.length}
                      </span>
                      <a
                        href={activeImage.src}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-light)] px-3 py-1 text-xs text-[var(--text-secondary)] transition-colors duration-300 hover:border-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <Maximize2 size={12} />
                        Full size
                      </a>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-xl border border-[var(--border-light)] bg-[#0a0a0a]">
                    <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#0a0a0a]">
                      <img
                        src={activeImage.src}
                        alt={activeImage.alt}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    {selectedImages.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={showPreviousImage}
                          aria-label="Previous screenshot"
                          className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-light)] bg-black/70 text-white backdrop-blur-sm transition-colors duration-300 hover:border-white hover:bg-black/90"
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <button
                          type="button"
                          onClick={showNextImage}
                          aria-label="Next screenshot"
                          className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-light)] bg-black/70 text-white backdrop-blur-sm transition-colors duration-300 hover:border-white hover:bg-black/90"
                        >
                          <ChevronRight size={18} />
                        </button>
                      </>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                    {activeImage.caption}
                  </p>

                  {selectedImages.length > 1 && (
                    <div className="mt-4 grid grid-cols-4 gap-3">
                      {selectedImages.map((image, idx) => (
                        <button
                          key={image.src}
                          type="button"
                          onClick={() => setActiveImageIndex(idx)}
                          aria-label={`View screenshot ${idx + 1}: ${image.alt}`}
                          className={`overflow-hidden rounded-lg border bg-[#0a0a0a] transition-all duration-200 ${
                            idx === activeImageIndex
                              ? 'border-white ring-1 ring-white/40'
                              : 'border-[var(--border-light)] opacity-65 hover:border-[var(--text-secondary)] hover:opacity-100'
                          }`}
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden">
                            <img
                              src={image.src}
                              alt={image.alt}
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Details */}
              <div className="grid gap-10 py-8 lg:grid-cols-[1fr_280px]">
                {/* Overview + Highlights */}
                <div className="space-y-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--text-primary)]">
                      Overview
                    </p>

                    <p className="mt-4 max-w-2xl text-sm leading-8 text-[var(--text-secondary)] sm:text-base">
                      {selectedProject.details}
                    </p>
                  </div>

                  {selectedProject.highlights &&
                    selectedProject.highlights.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--text-primary)]">
                          Key Highlights
                        </p>

                        <ul className="mt-4 space-y-2.5 text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
                          {selectedProject.highlights.map((highlight) => (
                            <li key={highlight} className="flex gap-3">
                              <span
                                aria-hidden="true"
                                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-secondary)]"
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                </div>

                {/* Technologies + Team */}
                <div className="space-y-8">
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

                  {selectedProject.team && (
                    <div>
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--text-primary)]">
                        <Users size={13} />
                        Team
                      </p>
                      <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                        {selectedProject.team}
                      </p>
                    </div>
                  )}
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