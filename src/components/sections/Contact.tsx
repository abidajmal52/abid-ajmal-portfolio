import TechBackground from '../ui/TechBackground'
function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[var(--border-light)]"
    >
        <TechBackground />
      <div className="relative z-10 container-main section-padding">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          {/* Heading */}
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--text-primary)]" />

              <p className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--text-primary)] sm:text-sm">
                Contact
              </p>
            </div>

            <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Let's turn ideas
              <br />
              <span className="text-gradient">into solutions.</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-7 text-[var(--text-primary)]/75 sm:text-lg">
              Interested in collaborating, discussing a project, or
              connecting about opportunities? Feel free to reach out.
            </p>
          </div>

          {/* Contact information */}
          <div className="grid gap-6 sm:grid-cols-2">
            <a
              href="mailto:abidajmal.2021@gmail.com"
              className="group border border-[var(--border-light)] p-6 transition-colors duration-300 hover:border-[var(--text-primary)]"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-primary)]">
                Email
              </p>

              <p className="mt-4 break-all text-sm font-medium text-[var(--text-primary)] sm:text-base">
                abidajmal.2021@gmail.com
              </p>
            </a>

            <a
              href="https://www.linkedin.com/in/abid-ajmal-tahmid-0759b62a7/"
              target="_blank"
              rel="noreferrer"
              className="group border border-[var(--border-light)] p-6 transition-colors duration-300 hover:border-[var(--text-primary)]"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-primary)]">
                LinkedIn
              </p>

              <p className="mt-4 text-sm font-medium text-[var(--text-primary)] sm:text-base">
                Connect professionally
              </p>
            </a>

            <a
              href="https://github.com/abidajmal52"
              target="_blank"
              rel="noreferrer"
              className="group border border-[var(--border-light)] p-6 transition-colors duration-300 hover:border-[var(--text-primary)]"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-primary)]">
                GitHub
              </p>

              <p className="mt-4 text-sm font-medium text-[var(--text-primary)] sm:text-base">
                View my work
              </p>
            </a>

            <div className="border border-[var(--border-light)] p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                Location
              </p>

              <p className="mt-4 text-sm font-medium text-[var(--text-primary)] sm:text-base">
                New Market,Dhaka-1205,Bangladesh
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact