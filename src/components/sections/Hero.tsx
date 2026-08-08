import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import TechBackground from '../ui/TechBackground'
import headshot from '../../assets/images/headshot.png'

function Hero() {
  const heroRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },
      })

      timeline
        .from('.hero-photo', {
          scale: 0.92,
          opacity: 0,
          duration: 0.8,
        })
        .from(
          '.hero-eyebrow',
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
          },
          '-=0.45',
        )
        .from(
          '.hero-title',
          {
            y: 40,
            opacity: 0,
            duration: 0.9,
          },
          '-=0.35',
        )
        .from(
          '.hero-description',
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          '-=0.45',
        )
        .from(
          '.hero-actions',
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
          },
          '-=0.35',
        )
        .from(
          '.hero-scroll',
          {
            y: 15,
            opacity: 0,
            duration: 0.6,
          },
          '-=0.25',
        )
    }, heroRef)

    return () => context.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen overflow-hidden"
    >
      {/* Technical background */}
      <TechBackground />

      {/* Background glow */}
      <div className="pointer-events-none absolute -right-40 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-white/[0.025] blur-3xl" />

      <div className="container-main relative z-10 flex min-h-screen items-center py-28 md:py-32">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* =========================
              Left — Hero content
          ========================== */}
          <div className="order-2 lg:order-1">
            {/* Eyebrow */}
            <div className="hero-eyebrow mb-7 flex items-center gap-3 sm:mb-8">
              <span className="h-px w-8 bg-[var(--text-secondary)] sm:w-10" />

              <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[var(--text-secondary)] sm:text-xs sm:tracking-[0.35em] md:text-sm">
                Computer Science · Software · Security
              </p>
            </div>

            {/* Heading */}
            <h1 className="hero-title max-w-4xl text-[3rem] font-bold leading-[1.08] tracking-[-0.04em] sm:text-6xl sm:leading-[1.05] md:text-7xl lg:text-[7rem] lg:leading-[0.98]">
              Abid Ajmal
              <br />
              <span className="text-gradient">Tahmid</span>
            </h1>

            {/* Description */}
            <p className="hero-description mt-7 max-w-2xl text-base leading-7 text-[var(--text-primary)]/75 sm:mt-8 sm:text-lg sm:leading-8 md:mt-10 md:text-xl">
              Building practical solutions across software development,
              AI, cybersecurity, and computer systems, with a focus on
              strong engineering fundamentals, problem-solving, and
              continuous learning.
            </p>

            {/* Actions */}
            <div className="hero-actions mt-9 flex flex-wrap items-center gap-3 sm:mt-12 sm:gap-4">
              {/* View Projects */}
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition-all duration-300 hover:bg-neutral-200 sm:px-6"
              >
                View Projects

                <ArrowDown
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </a>

              {/* Resume */}
              <a
                href="/resume/abid-ajmal-tahmid-resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition-all duration-300 hover:bg-neutral-200 sm:px-6"
              >
                Resume

                <ArrowUpRight size={17} />
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/abidajmal52"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition-all duration-300 hover:bg-neutral-200 sm:px-6"
              >
                GitHub

                <ArrowUpRight size={17} />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/abid-ajmal-tahmid-0759b62a7/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition-all duration-300 hover:bg-neutral-200 sm:px-6"
              >
                LinkedIn

                <ArrowUpRight size={17} />
              </a>
            </div>

            {/* Scroll indicator */}
            <div className="hero-scroll mt-16 flex items-center gap-3 text-sm text-[var(--text-muted)] md:mt-24">
              <ArrowDown size={16} />
              <span>Scroll to explore</span>
            </div>
          </div>

          {/* =========================
              Right — Professional photo
          ========================== */}
          <div className="hero-photo order-1 flex justify-center lg:order-2 lg:justify-end">
            <div className="relative">
              {/* Outer ring */}
              <div className="absolute -inset-3 rounded-full border border-[var(--border-light)] opacity-60" />

              {/* Photo */}
              <div className="relative h-56 w-56 overflow-hidden rounded-full border border-[var(--border-light)] bg-black sm:h-64 sm:w-64 md:h-72 md:w-72 lg:h-80 lg:w-80">
                <img
                  src={headshot}
                  alt="Abid Ajmal Tahmid"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-full bg-gradient-to-t from-[var(--background)] to-transparent" />
    </section>
  )
}

export default Hero