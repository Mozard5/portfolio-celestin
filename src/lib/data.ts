import type { SiteConfig, Skill, Project, Certification } from '@/types'

// ── Site Configuration ────────────────────────────────────────────
export const siteConfig: SiteConfig = {
  name: 'Celestin Soumaoro',
  title: 'Étudiant en Informatique',
  tagline: 'Passionné par les Réseaux Informatiques & les Technologies IT',
  bio: `Étudiant en informatique ambitieux, je me spécialise dans les réseaux informatiques, 
  l'administration système et les technologies de l'information. Mon objectif est de devenir 
  ingénieur réseaux et de contribuer à la construction d'infrastructures IT robustes et sécurisées. 
  Curieux, rigoureux et toujours en quête d'apprentissage, je combine théorie académique et 
  pratique terrain pour développer des compétences solides et adaptées aux enjeux technologiques actuels.`,
  email: 'soumaorocelestin3@email.com',
  location: 'Conakry, Guinée',
  github: 'https://github.com/Mozard5',
  linkedin: 'https://www.linkedin.com/in/celestin-soumaoro-1693013b7',
  whatsapp: '+224 610739777',
  cvUrl: '/cv-celestin-soumaoro.pdf',
}

// ── Skills ────────────────────────────────────────────────────────
export const skills: Skill[] = [
  // Réseau
  { name: 'Réseaux Informatiques', level: 85, category: 'network' },
  { name: 'TCP/IP & Protocoles', level: 80, category: 'network' },
  { name: 'Cisco / Packet Tracer', level: 75, category: 'network' },
  { name: 'Wi-Fi & LAN/WAN', level: 78, category: 'network' },
  // Sysadmin
  { name: 'Linux (Ubuntu, Debian)', level: 82, category: 'sysadmin' },
  { name: 'Windows Server', level: 70, category: 'sysadmin' },
  { name: 'Virtualisation (VMware/VBox)', level: 75, category: 'sysadmin' },
  { name: 'Administration Système', level: 78, category: 'sysadmin' },
  // Sécurité
  { name: 'Sécurité Informatique', level: 65, category: 'security' },
  { name: 'Pare-feu & VPN', level: 68, category: 'security' },
  // Web
  { name: 'Développement Web', level: 72, category: 'web' },
  { name: 'HTML/CSS/JavaScript', level: 75, category: 'web' },
  // Outils
  { name: 'Git & GitHub', level: 80, category: 'tools' },
  { name: 'Cloud Computing', level: 60, category: 'tools' },
  { name: 'Maintenance Informatique', level: 85, category: 'tools' },
]

// ── Projects (will be overridden by CMS data in production) ──────
export const defaultProjects: Project[] = [
  {
    slug: 'infrastructure-reseau-entreprise',
    title: 'Infrastructure Réseau d\'Entreprise',
    description: 'Conception et simulation d\'une infrastructure réseau complète pour une PME incluant VLAN, routage inter-VLAN, DHCP et sécurité périmétrique.',
    longDescription: 'Ce projet simule l\'infrastructure réseau d\'une entreprise avec 3 sites interconnectés. Il inclut la segmentation par VLAN, le routage inter-VLAN avec des routeurs Cisco, la mise en place d\'un serveur DHCP centralisé et un pare-feu pour sécuriser les accès externes.',
    technologies: ['Cisco Packet Tracer', 'VLAN', 'OSPF', 'DHCP', 'ACL'],
    githubUrl: 'https://github.com/celestinsoumaoro/reseau-entreprise',
    date: '2024-03',
    featured: true,
    category: 'network',
  },
  {
    slug: 'serveur-linux-debian',
    title: 'Serveur Multi-Services Linux',
    description: 'Configuration d\'un serveur Debian complet avec Apache, MySQL, PHP, FTP, SSH et monitoring système via Nagios.',
    technologies: ['Debian', 'Apache2', 'MySQL', 'PHP', 'Nagios', 'SSH', 'FTP'],
    githubUrl: 'https://github.com/celestinsoumaoro/serveur-debian',
    date: '2024-06',
    featured: true,
    category: 'sysadmin',
  },
  {
    slug: 'portfolio-web',
    title: 'Portfolio Personnel',
    description: 'Ce portfolio moderne développé avec Next.js, TypeScript et Tailwind CSS avec intégration Decap CMS pour la gestion de contenu.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Decap CMS'],
    githubUrl: 'https://github.com/celestinsoumaoro/portfolio',
    demoUrl: 'https://celestinsoumaoro.vercel.app',
    date: '2024-07',
    category: 'web',
  },
  {
    slug: 'analyse-trafic-wireshark',
    title: 'Analyse de Trafic Réseau',
    description: 'Étude et analyse de paquets réseau avec Wireshark pour détecter des anomalies et comprendre les protocoles TCP/IP, HTTP, DNS et ARP.',
    technologies: ['Wireshark', 'TCP/IP', 'DNS', 'HTTP', 'ARP'],
    githubUrl: 'https://github.com/celestinsoumaoro/analyse-trafic',
    date: '2024-04',
    category: 'security',
  },
]

// ── Certifications (will be overridden by CMS) ────────────────────
export const defaultCertifications: Certification[] = [
  {
    id: 'cisco-intro-networks',
    title: 'Introduction to Networks (ITN)',
    issuer: 'Cisco Networking Academy',
    date: '2024-02',
    description: 'Fondamentaux des réseaux informatiques, protocoles et architecture TCP/IP.',
  },
  {
    id: 'linux-essentials',
    title: 'Linux Essentials',
    issuer: 'Linux Professional Institute (LPI)',
    date: '2024-05',
    description: 'Compétences fondamentales en système Linux, ligne de commande et administration.',
  },
  {
    id: 'google-it-support',
    title: 'Google IT Support Certificate',
    issuer: 'Google / Coursera',
    date: '2023-11',
    credentialUrl: 'https://coursera.org/verify/',
    description: 'Support informatique, systèmes d\'exploitation, réseaux et sécurité.',
  },
]
