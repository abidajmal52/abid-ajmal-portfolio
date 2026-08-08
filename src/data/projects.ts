export interface Project {
  title: string
  description: string
  details: string
  technologies: string[]
  category: string
  live?: string
  repo?: string
  repoLabel?: 'Source Code' | 'Client Repo'
  featured: boolean
}

export const projects: Project[] = [
  {
    title: 'NexasEstate',
    description:
      'A property management platform designed to streamline property listings, management, and user interactions through a modern full-stack web application.',
    details:
      'NexasEstate is a full-stack property management system focused on organizing property information, presenting listings clearly, and providing a structured platform for property-related interactions.',
    technologies: [
      'React',
      'JavaScript',
      'Node.js',
      'Express',
      'MongoDB',
    ],
    category: 'Full-Stack Development',
    live: 'https://nexas-state.netlify.app/',
    repo: 'https://github.com/abidajmal52/Nexas_state',
    repoLabel: 'Source Code',
    featured: true,
  },

  {
    title: 'AI Face Recognition Attendance System',
    description:
      'An AI-powered attendance system that uses facial recognition and computer vision to automate attendance tracking and management.',
    details:
      'An AI-powered attendance system designed to automate attendance recording through facial recognition. The project combines Python, OpenCV, and face recognition techniques to identify users and support efficient attendance management.',
    technologies: [
      'Python',
      'OpenCV',
      'Face Recognition',
    ],
    category: 'AI / Computer Vision',
    live: '',
    repo: '',
    repoLabel: 'Source Code',
    featured: true,
  },

  {
    title: 'Emergency Transport Navigation System',
    description:
      'A navigation system designed to find shortest emergency transport routes while accounting for blocked roads using graph algorithms and Dijkstra’s shortest-path algorithm.',
    details:
      'A shortest-path navigation system designed for emergency transportation. It models roads as a graph and uses Dijkstra’s algorithm to calculate efficient routes while accounting for blocked roads.',
    technologies: [
      'C++',
      'Dijkstra',
      'Graph Algorithms',
      'HTML',
      'JSON',
    ],
    category: 'Algorithms / Systems',
    live: '',
    repo: 'https://github.com/abidajmal52/city-navigation-system',
    repoLabel: 'Source Code',
    featured: true,
  },

  {
    title: 'LanChat',
    description:
      'A local network chat application focused on real-time communication between users over a LAN using socket-based networking concepts.',
    details:
      'A LAN-based chat application focused on real-time communication between connected users. The project explores socket programming, networking concepts, and multithreading for handling communication between multiple clients.',
    technologies: [
      'C++',
      'Socket Programming',
      'Networking',
      'Multithreading',
    ],
    category: 'Networking / Systems',
    live: '',
    repo: 'https://github.com/abidajmal52/LanChat',
    repoLabel: 'Source Code',
    featured: true,
  },

  {
    title: 'BRICKE Luxury Store',
    description:
      'An experimental luxury e-commerce experience that transforms an ordinary brick into a premium digital product through interactive 3D visuals, animations, and a mini-game.',
    details:
      'An experimental interactive e-commerce experience built around the concept of selling an ordinary brick as a luxury product. The project focuses on immersive visual presentation through 3D graphics, animations, interactive elements, and a mini-game.',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'Three.js',
      'GSAP',
    ],
    category: 'Creative Web Development',
    live: 'https://abidajmal52.github.io/bricke-luxury-store/',
    repo: 'https://github.com/abidajmal52/bricke-luxury-store',
    repoLabel: 'Source Code',
    featured: true,
  },
]