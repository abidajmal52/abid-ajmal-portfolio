import crosscashDashboard from '../assets/projects/crosscash/dashboard.jpg'
import crosscashTransfer from '../assets/projects/crosscash/transfer.png'
import crosscashSecurity from '../assets/projects/crosscash/security.png'
import crosscashLogin from '../assets/projects/crosscash/login.png'

import leaktraceDashboard from '../assets/projects/leaktrace/dashboard.jpg'
import leaktraceForensicLab from '../assets/projects/leaktrace/forensic-lab.jpg'
import leaktraceStitchCatalog from '../assets/projects/leaktrace/stitch-catalog.jpg'
import leaktraceLogin from '../assets/projects/leaktrace/login.jpg'

import hospitalArchitecture from '../assets/projects/hospital-network/architecture.jpg'
import hospitalTopology from '../assets/projects/hospital-network/packet-tracer-topology.jpg'
import hospitalServicesPortal from '../assets/projects/hospital-network/services-portal.jpg'
import hospitalPingVerification from '../assets/projects/hospital-network/ping-verification.jpg'

import nexasProperties from '../assets/projects/nexasestate/properties.png'
import nexasLanding from '../assets/projects/nexasestate/landing.png'
import nexasLogin from '../assets/projects/nexasestate/login.png'
import nexasRegister from '../assets/projects/nexasestate/register.png'

import lanchatChat from '../assets/projects/lanchat/chat.png'
import lanchatLogin from '../assets/projects/lanchat/login.png'
import lanchatIp from '../assets/projects/lanchat/ip.png'
import lanchatPath from '../assets/projects/lanchat/path.png'

import brickeHero from '../assets/projects/bricke/hero.png'
import brickeDarkMode from '../assets/projects/bricke/dark-mode.png'
import brickeGame from '../assets/projects/bricke/game.png'
import brickePopup from '../assets/projects/bricke/popup.png'

import cityNavWeb from '../assets/projects/city-navigation/web-output.png'
import cityNavBasic from '../assets/projects/city-navigation/web-output-basic.png'
import cityNavGraph from '../assets/projects/city-navigation/dhaka-graph-plot.png'
import cityNavExample from '../assets/projects/city-navigation/example-output.jpg'

export interface ProjectImage {
  src: string
  alt: string
  caption: string
}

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
  highlights?: string[]
  team?: string
  images?: ProjectImage[]
}

export const projects: Project[] = [
  {
    title: 'CrossCash',
    description:
      'A full-stack fintech portal demonstrating interoperable cross-wallet transfers across mobile financial services (bKash, Nagad, and Rocket) in Bangladesh.',
    details:
      'CrossCash unifies multiple mobile financial service accounts into a single responsive web application. It simulates seamless cross-platform money transfers with live fee breakdowns, Bangla QR merchant payment workflows, bilingual (EN/BN) navigation, and security controls including PIN login, WebAuthn biometric unlock, 2FA, active device management, and emergency account freeze.',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'MongoDB',
      'WebAuthn',
      'QR Code',
    ],
    category: 'Software Development Project',
    live: 'https://cross-cash.vercel.app/',
    repo: 'https://github.com/Fahim-p2062/crossCash',
    repoLabel: 'Source Code',
    featured: true,
    highlights: [
      'Interoperable cross-wallet transfer wizard between bKash, Nagad, and Rocket with live cost and fee breakdown.',
      'Reconciled multi-wallet dashboard with Bangla QR merchant pay workflows, recent activity ledger, and EN/BN language toggle.',
      'Security center with PIN authentication, WebAuthn biometric fast unlock, 2FA OTP settings, active device revocation, and emergency wallet freeze.',
      'Split Next.js App Router frontend with responsive mobile/desktop views and Node.js/Express + MongoDB (Mongoose) backend.',
    ],
    images: [
      {
        src: crosscashDashboard,
        alt: 'CrossCash main dashboard showing connected bKash, Nagad, and Rocket wallets',
        caption:
          'Main Dashboard — Reconciled balance across linked bKash, Nagad, and Rocket wallets with Bangla QR and instant cross-send.',
      },
      {
        src: crosscashTransfer,
        alt: 'CrossCash cross-platform transfer screen from bKash to Nagad',
        caption:
          'Cross-Platform Transfer — Interoperable bKash-to-Nagad transfer flow with recipient verification and live cost breakdown.',
      },
      {
        src: crosscashSecurity,
        alt: 'CrossCash security settings page showing 2FA, biometric unlock, and active devices',
        caption:
          'Security & Access Controls — Biometric unlock, 2FA OTP, active session management, and emergency account lockdown.',
      },
      {
        src: crosscashLogin,
        alt: 'CrossCash login screen with phone number, PIN, and biometric unlock',
        caption:
          'Authentication Flow — Phone number and PIN sign-in with 1-tap fingerprint / Face ID fast unlock.',
      },
    ],
  },

  {
    title: 'LeakTrace - Improved Data Leakage Detection System',
    description:
      'A secure file distribution, steganographic watermarking, and forensic leak attribution platform designed to trace leaked documents back to their recipient.',
    details:
      'LeakTrace is a full-stack forensic watermarking portal that embeds unique tracking identifiers into text and image carriers before distribution, maintains a tamper-evident audit trail, and performs inverse attribution analysis on intercepted files. I contributed to the steganographic watermarking module (FR-3), covering RFC 4122 UUID v4 tracking tokens, image LSB resolution boundaries, and text cover capacity validation.',
    technologies: [
      'React',
      'Vite',
      'Node.js',
      'Express',
      'JWT',
      'Steganography',
      'Multer',
      'Bcrypt',
    ],
    category: 'Security / Full-Stack',
    live: '',
    repo: 'https://github.com/Fahimgg62/Improved-Data-Leakage-Detection-System',
    repoLabel: 'Source Code',
    featured: true,
    team: 'Abid Ajmal Tahmid, Fahim Bin Zaman, Hojaifa, and teammate',
    highlights: [
      'Secure ingestion & validation for .txt, .jpg, .jpeg, and .bmp carriers (up to 50 MB) with SHA-256 checksums.',
      'Text steganography (zero-width Unicode encoding, ≥50 words capacity) and 24-bit image LSB watermarking (≥256×256 px) using canonical UUID v4 tokens.',
      'Target agent allocation with 1–20 recipient batch limits, 1–30 day access expiration, and batched dispatch controls.',
      'Forensic leak analysis engine tolerating ≤5.0% Bit Error Rate (BER) with bitwise Hamming distance attribution (≥80.0% confidence threshold).',
      'Backed by a 12-case automated Equivalence Partitioning & Boundary Value Analysis (EP/BVA) test suite.',
    ],
    images: [
      {
        src: leaktraceDashboard,
        alt: 'LeakTrace SOC dashboard showing forensic telemetry and audit trail',
        caption:
          'Forensic Operations Command — Real-time steganographic telemetry, watermarking standards, and live audit trail.',
      },
      {
        src: leaktraceForensicLab,
        alt: 'LeakTrace Forensic Lab FR-5 Engine for steganographic leak analysis',
        caption:
          'Forensic Lab (FR-5 Engine) — Intercepted artifact upload and Bit Error Rate (BER) noise simulation for leak attribution.',
      },
      {
        src: leaktraceStitchCatalog,
        alt: 'LeakTrace Stitch prototype screen catalog showing 21 screens',
        caption:
          'Stitch Prototype Screen Catalog — Integrated 21-screen reference browser covering the forensic portal UI.',
      },
      {
        src: leaktraceLogin,
        alt: 'LeakTrace authentication portal with quick credential presets',
        caption:
          'Authentication Portal — Role-based clearance login with administrator and security agent credential presets.',
      },
    ],
  },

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
    images: [
      {
        src: nexasProperties,
        alt: 'NexasEstate available properties listing grid showing apartments, villas, and commercial spaces',
        caption:
          'Available Properties — Property listing grid displaying vacant units, locations, categories, and monthly rent.',
      },
      {
        src: nexasLanding,
        alt: 'NexasEstate dark landing page with search bar and navigation',
        caption:
          'Landing Page — Hero search experience allowing users to browse properties by name or city.',
      },
      {
        src: nexasLogin,
        alt: 'NexasEstate role-based sign-in screen for Landlord, Tenant, Staff, and Admin',
        caption:
          'Role-Based Sign In — Dedicated login views for Landlord, Tenant, Staff, and Admin accounts.',
      },
      {
        src: nexasRegister,
        alt: 'NexasEstate account registration form for Landlord and Tenant roles',
        caption:
          'Account Registration — Onboarding flow for creating new Landlord or Tenant accounts.',
      },
    ],
  },

  {
    title: 'Smart Multi-Specialty Hospital Network with Cisco Packet Tracer',
    description:
      'A multi-site enterprise hospital network simulation connecting six healthcare facilities with VLAN segmentation, dynamic EIGRP routing, NAT/PAT, ACLs, and centralized services.',
    details:
      'Developed as a Computer Network Laboratory team project, this Cisco Packet Tracer design unifies six healthcare sites—Main Hospital Headquarters, Diagnostic Center, Emergency Clinic, Telemedicine Branch, Maternity Hospital, and Children Care Hospital—into a secure, scalable network architecture. Departments are isolated via VLANs and Inter-VLAN routing over a VLSM IPv4 addressing scheme, interconnected through EIGRP dynamic routing, and protected with NAT/PAT and Access Control Lists while hosting centralized DHCP, DNS, HTTP, FTP, and Email services.',
    technologies: [
      'Cisco Packet Tracer',
      'VLSM Subnetting',
      'VLANs',
      'Inter-VLAN Routing',
      'EIGRP',
      'DHCP / DNS',
      'NAT / PAT',
      'ACLs',
    ],
    category: 'Computer Networking / Simulation',
    live: '',
    repo: '',
    repoLabel: 'Source Code',
    featured: true,
    team: 'Abid Ajmal Tahmid, Md. Hanan Asrabi Ayon, Fahim Bin Zaman, Hojaifa Rahman Khan',
    highlights: [
      'Connected 6 healthcare locations: Main Hospital HQ, Diagnostic Center, Emergency Clinic, Telemedicine Branch, Maternity Hospital, and Children Care Hospital.',
      'Designed IPv4 VLSM subnetting blocks (10.0.0.0/22 through 10.5.0.0/24) and VLAN-based departmental segmentation with Inter-VLAN routing.',
      'Configured dynamic inter-site routing with EIGRP across Core and Edge routers connected to an ISP router (R0).',
      'Deployed centralized network services including DHCP, DNS, HTTP (http://hospital.com), FTP, and Email.',
      'Enforced controlled external access and departmental policies via NAT/PAT and Access Control Lists (ACLs), verified with 0% packet loss ping tests.',
    ],
    images: [
      {
        src: hospitalArchitecture,
        alt: 'Logical network architecture diagram connecting six hospital branches via ISP router R0',
        caption:
          'Logical Network Architecture — Six healthcare branches with Edge/Core router hierarchy, VLANs, EIGRP internal routing, and NAT/PAT.',
      },
      {
        src: hospitalTopology,
        alt: 'Cisco Packet Tracer simulation topology with VLSM subnetting and port ranges',
        caption:
          'Cisco Packet Tracer Topology — Full multi-site simulation displaying subnet blocks, VLAN port ranges, and default gateways.',
      },
      {
        src: hospitalServicesPortal,
        alt: 'Hospital Internet Services Portal loaded at http://hospital.com inside Packet Tracer browser',
        caption:
          'Hospital Internet Services Portal — Verified DNS and HTTP service delivery at http://hospital.com.',
      },
      {
        src: hospitalPingVerification,
        alt: 'Packet Tracer command prompt showing successful ping to 10.0.1.65 with 0% packet loss',
        caption:
          'Connectivity Verification — Inter-branch ping test to 10.0.1.65 (4/4 packets received, 0% loss, avg 17 ms).',
      },
    ],
  },

  {
    title: 'LanChat',
    description:
      'A local network chat application focused on real-time communication between users over a LAN using socket-based networking concepts.',
    details:
      'A LAN-based chat application built with Java Swing and socket programming for real-time messaging over a shared Wi-Fi network. It supports multi-threaded client-server communication, rooms, private messaging, a JSON-based messaging protocol, and SQLite persistence for user data and chat history.',
    technologies: [
      'Java',
      'Java Swing',
      'Socket Programming',
      'Multithreading',
      'SQLite',
      'JSON',
      'Maven',
    ],
    category: 'Networking / Systems',
    live: '',
    repo: 'https://github.com/abidajmal52/LanChat',
    repoLabel: 'Source Code',
    featured: true,
    images: [
      {
        src: lanchatChat,
        alt: 'LanChat main desktop chat window showing rooms, active users, private messaging, and dark mode controls',
        caption:
          'Main Chat Workspace — Public chat room with controls to create/join rooms, browse active users, send private messages, and toggle dark mode.',
      },
      {
        src: lanchatLogin,
        alt: 'LanChat login and sign-up window with server IP, username, and password fields',
        caption:
          'Login & Sign Up — Connects clients to the local LAN server IP with persistent authentication.',
      },
      {
        src: lanchatIp,
        alt: 'LanChat server started dialog showing local IP address and port 5050',
        caption:
          'Server Startup Dialog — Displays the active LAN IP address and listening port (5050) for client connections.',
      },
      {
        src: lanchatPath,
        alt: 'LanChat launcher prompt choosing between Run Server and Run Client',
        caption:
          'Application Launcher — Lets users launch either the chat server or a client instance from one interface.',
      },
    ],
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
    images: [
      {
        src: brickeHero,
        alt: 'BRICKE Luxury Store hero section with 3D brick model and particle background',
        caption:
          'Hero Experience — Interactive 3D brick centerpiece over a dynamic particle network.',
      },
      {
        src: brickeDarkMode,
        alt: 'BRICKE Luxury Store side-by-side comparison of light and dark theme feature cards',
        caption:
          'Light & Dark Modes — Responsive theme switching across the product feature showcase.',
      },
      {
        src: brickeGame,
        alt: 'BRICKE Luxury Store interactive brick-catching mini-game with live score counter',
        caption:
          'Interactive Mini-Game — Browser arcade mini-game where players catch falling luxury bricks.',
      },
      {
        src: brickePopup,
        alt: 'BRICKE Luxury Store reward modal displaying BRICKE10 discount code',
        caption:
          'Reward Modal — Unlocks a promotional discount popup upon completing the mini-game challenge.',
      },
    ],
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
    images: [
      {
        src: cityNavWeb,
        alt: 'Emergency Navigation Simulator web app showing Dhaka road graph and shortest path',
        caption:
          'Web Simulator (Dhaka Graph) — Interactive canvas with Dijkstra routing, source/destination selection, and live road-block rerouting.',
      },
      {
        src: cityNavBasic,
        alt: 'Emergency Navigation Simulator basic numbered node graph view',
        caption:
          'Base Graph View — Weighted edge list with interactive Block toggles and step-by-step path cost calculation.',
      },
      {
        src: cityNavGraph,
        alt: 'GPS latitude and longitude plot of 9 Dhaka areas connected in the navigation graph',
        caption:
          'GPS Graph Plot — Coordinate visualization of the 9 Dhaka areas modeled in the JSON road network.',
      },
      {
        src: cityNavExample,
        alt: 'C++ console output showing dynamic edge blocking and vehicle reaching destination',
        caption:
          'C++ Console Simulation — Terminal visualization supporting dynamic edge blocking and live route traversal.',
      },
    ],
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
    featured: false,
  },
]