import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import TechBackground from '../ui/TechBackground'

const skillGroups = [
  {
    number: '01',
    title: 'Frontend Engineering',
    description: 'Building responsive, animated, and interactive web experiences.',
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'Vite',
      'Three.js',
      'GSAP',
      'Framer Motion',
    ],
  },
  {
    number: '02',
    title: 'Backend Engineering',
    description: 'Developing full-stack application logic, auth flows, and APIs.',
    skills: [
      'Node.js',
      'Express',
      'Flask',
      'REST APIs',
      'JWT',
      'Multer',
      'JSON Protocol',
    ],
  },
  {
    number: '03',
    title: 'Databases & Data',
    description: 'Designing relational and document storage for applications.',
    skills: [
      'MongoDB',
      'Mongoose',
      'MySQL',
      'SQLite',
      'JSON',
    ],
  },
  {
    number: '04',
    title: 'Networking & Simulation',
    description: 'Designing enterprise topologies, routing, and socket communication.',
    skills: [
      'Cisco Packet Tracer',
      'VLSM Subnetting',
      'VLANs',
      'Inter-VLAN Routing',
      'EIGRP',
      'DHCP / DNS',
      'NAT / PAT',
      'ACLs',
      'Socket Programming',
    ],
  },
  {
    number: '05',
    title: 'Security & Forensics',
    description: 'Implementing authentication safeguards and data-leak attribution.',
    skills: [
      'WebAuthn',
      'Steganography',
      'Watermarking',
      'Bcrypt',
      'SHA-256',
      '2FA / Access Control',
    ],
  },
  {
    number: '06',
    title: 'AI / Computer Vision',
    description: 'Exploring intelligent applications and visual data processing.',
    skills: [
      'Python',
      'OpenCV',
      'Face Recognition',
    ],
  },
  {
    number: '07',
    title: 'Programming & Systems',
    description: 'Applying core programming, desktop UI, and algorithm design.',
    skills: [
      'C',
      'C++',
      'Java',
      'Java Swing',
      'Multithreading',
      'Graph Algorithms',
      "Dijkstra's Algorithm",
    ],
  },
  {
    number: '08',
    title: 'Tools, Cloud & Testing',
    description: 'Supporting development, verification, and production deployment.',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Chrome DevTools',
      'Maven',
      'Vercel',
      'Netlify',
      'EP / BVA Testing',
    ],
  },
]

function EngineeringStack() {
  const stackRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.from('.stack-heading', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      })

      gsap.from('.skill-group', {
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        delay: 0.15,
        ease: 'power3.out',
      })
    }, stackRef)

    return () => context.revert()
  }, [])

  return (
    <section
      ref={stackRef}
      id="engineering-stack"
      className="relative overflow-hidden border-t border-[var(--border-light)]"
    >
      {/* Technical background */}
      <TechBackground />

      {/* Main content */}
      <div className="relative z-10 container-main section-padding">
        {/* Heading */}
        <div className="stack-heading max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[var(--text-secondary)]" />

            <p className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--text-secondary)] sm:text-sm">
              Engineering Stack
            </p>
          </div>

          <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            Tech Ecosystem
            <br />
            <span className="text-gradient">From client to server.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--text-secondary)] sm:text-lg">
            A practical collection of frameworks, languages, and tools I use
            across full-stack web development, networking, security, AI,
            computer vision, systems programming, and databases.
          </p>
        </div>

        {/* Skill groups */}
        <div className="mt-16 grid border-t border-[var(--border-light)] md:grid-cols-2">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="skill-group group relative border-b border-[var(--border-light)] py-8 md:min-h-[220px] md:px-8 md:py-10 md:odd:border-r md:first:pt-10"
            >
              {/* Number */}
              <span className="text-xs font-medium tracking-[0.2em] text-[var(--text-muted)] transition-colors duration-300 group-hover:text-[var(--text-secondary)]">
                {group.number}
              </span>

              {/* Title */}
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-[var(--text-primary)] sm:text-xl">
                {group.title}
              </h3>

              {/* Description */}
              <p className="mt-3 max-w-md text-sm leading-6 text-[var(--text-secondary)]">
                {group.description}
              </p>

              {/* Skills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[var(--border-light)] px-3 py-1.5 text-xs text-[var(--text-secondary)] transition-all duration-300 group-hover:border-[var(--border-light)] hover:border-[var(--text-secondary)] hover:text-[var(--text-primary)] sm:text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Hover accent */}
              <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-[var(--text-secondary)] opacity-40 transition-opacity duration-300 group-hover:opacity-100" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EngineeringStack