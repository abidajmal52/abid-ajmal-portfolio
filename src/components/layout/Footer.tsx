function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--border-light)]">
      <div className="container-main flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[var(--text-primary)]/70">
          © {currentYear} Abid Ajmal Tahmid. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/abidajmal52"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-[var(--text-primary)]/70 transition-colors duration-300 hover:text-[var(--text-primary)]"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/abid-ajmal-tahmid-0759b62a7/"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-[var(--text-primary)]/70 transition-colors duration-300 hover:text-[var(--text-primary)]"
          >
            LinkedIn
          </a>

          <a
            href="#home"
            className="text-sm text-[var(--text-primary)]/70 transition-colors duration-300 hover:text-[var(--text-primary)]"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer