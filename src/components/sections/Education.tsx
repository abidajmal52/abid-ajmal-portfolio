import TechBackground from '../ui/TechBackground'
const education = [
  {
    number: '01',
    level: 'University',
    degree: 'B.Sc. in Computer Science & Engineering',
    institution: 'Bangladesh University of Professionals,Dhaka,Bangladesh',
    result: 'CGPA: 3.60/4.00',
    period: '2024 — Present',
    focus: 'Computer Science & Engineering',
  },
  {
    number: '02',
    level: 'Higher Secondary Certificate',
    degree: 'HSC',
    institution: 'Notre Dame College,Dhaka,Bangladesh',
    result: 'GPA: 5.00/5.00',
    period: '2021-2023',
    focus: 'Science',
  },
  {
    number: '03',
    level: 'Secondary School Certificate',
    degree: 'SSC',
    institution: 'Government Laboratory High School,Dhaka,Bangladesh',
    result: 'GPA: 5.00/5.00',
    period: '2019-2021',
    focus: 'Science',
  },
]

function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden border-t border-[var(--border-light)]"
    >
        <TechBackground />
      <div className="relative z-10 container-main section-padding">
        {/* Heading */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--text-primary)]" />

            <p className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--text-primary)] sm:text-sm">
              Education
            </p>
          </div>

          <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            Academic
            <br />
            <span className="text-gradient">foundation.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--text-primary)] sm:text-lg">
            My academic journey in computer science and foundational
            education.
          </p>
        </div>

        {/* Education entries */}
        <div className="mt-16 border-t border-[var(--border-light)]">
          {education.map((item) => (
            <article
              key={item.number}
              className="grid gap-6 border-b border-[var(--border-light)] py-8 sm:grid-cols-[80px_1fr_auto] sm:items-start sm:py-10"
            >
              {/* Number */}
              <span className="text-xs font-medium tracking-[0.2em] text-[var(--text-muted)]">
                {item.number}
              </span>

              {/* Main information */}
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-primary)]">
                  {item.level}
                </p>

                <h3 className="mt-3 text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                  {item.degree}
                </h3>

                <p className="mt-2 text-base text-[var(--text-primary)]">
                  {item.institution}
                </p>

                <p className="mt-4 text-sm text-[var(--text-primary)]">
                  {item.focus}
                </p>
              </div>

              {/* Result & period */}
              <div className="sm:text-right">
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  {item.result}
                </p>

                <p className="mt-2 text-sm text-[var(--text-primary)]">
                  {item.period}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education