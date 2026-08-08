import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import TechBackground from '../ui/TechBackground'

function About() {
  const aboutRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.from('.about-content', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })

      gsap.from('.about-details', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        delay: 0.15,
        ease: 'power3.out',
      })
    }, aboutRef)

    return () => context.revert()
  }, [])

  return (
    <section
      ref={aboutRef}
      id="about"
      className="relative overflow-hidden border-t border-[var(--border-light)]"
    >
      {/* Technical background */}
      <TechBackground />

      {/* Main content */}
      <div className="relative z-10 container-main section-padding">
        <div className="grid gap-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          {/* Section heading */}
          <div className="relative">
            <div className="sticky top-32">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[var(--text-secondary)]" />

                <p className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--text-secondary)] sm:text-sm">
                  About
                </p>
              </div>

              <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Building with
                <br />
                <span className="text-gradient">curiosity.</span>
              </h2>

              <p className="mt-6 max-w-xs text-sm leading-6 text-[var(--text-secondary)]">
                Learning through projects, experimentation, and continuous
                improvement.
              </p>
            </div>
          </div>

          {/* About content */}
          <div className="about-content max-w-3xl">
            <div className="border-l border-[var(--border-light)] pl-6 sm:pl-8">
              <p className="text-lg leading-8 text-[var(--text-secondary)] sm:text-xl sm:leading-9">
                I am a Computer Science and Engineering undergraduate
                interested in software engineering, modern web development,
                artificial intelligence, and building practical software
                solutions.
              </p>

              <p className="mt-8 text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
                My projects span interactive web experiences, full-stack
                applications, computer vision, networking, databases, and
                software systems. I enjoy turning ideas into functional
                products while continuously improving my understanding of
                computer science and software engineering.
              </p>

              <p className="mt-8 text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
                Currently, I am focused on strengthening my frontend and
                full-stack development skills while exploring AI-powered
                applications and building projects that combine solid
                engineering fundamentals with useful user experiences.
              </p>
            </div>

            {/* Technical identity */}
            <div className="about-details mt-12 grid gap-6 border-t border-[var(--border-light)] pt-8 sm:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                  Focus
                </p>

                <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                  Software Engineering
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                  Interests
                </p>

                <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                  Web · AI · Systems · Security
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                  Approach
                </p>

                <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                  Build · Learn · Improve
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About