export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SkillItem {
  name: string;
  iconKey: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle?: string;
  items: SkillItem[];
}

export interface SkillFilterTab {
  id: string;
  label: string;
}

export interface ProjectMateModuleGroup {
  id: string;
  label: string;
  summary: string;
  features: string[];
}

export interface ArchitectureLayer {
  layer: string;
  technologies: string;
  responsibility: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  category: string;
  caseStudyBadge: string;
  description: string[];
  problemSolved: string;
  proposedSolution: string;
  roleTitle: string;
  contributions: string[];
  architectureLayers: ArchitectureLayer[];
  developmentDetails: string[];
  features: string[];
  techStack: SkillItem[];
  learningOutcomes: string[];
  githubUrl?: string;
}

export interface SecondaryProjectFeature {
  title: string;
  description: string;
}

export interface SecondaryProject {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  caseStudyBadge: string;
  description: string;
  descriptionParagraphs: string[];
  overview: string;
  objective: string;
  proposedSolution: string;
  roleTitle: string;
  contributions: string[];
  architectureLayers: ArchitectureLayer[];
  howItWorks: string;
  explorationContext: string;
  features: SecondaryProjectFeature[];
  highlights: string[];
  keyConcepts: string[];
  protocols: string[];
  techStack: SkillItem[];
  learningOutcomes: string[];
}

export interface ExperienceItem {
  position: string;
  company: string;
  responsibilities: string[];
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
}

export interface CertificationItem {
  issuer: string;
  title: string;
}

export const PERSONAL_INFO = {
  name: 'VIGNESH N',
  displayName: 'VIGNESH N',
  roleTitle: 'Computer Science & Engineering Graduate | Aspiring Full-Stack Developer',
  professionalTitle:
    'B.E. in Computer Science and Engineering Graduate | Aspiring Full-Stack Developer',
  location: 'Coimbatore, India',
  email: 'vignesh.n.0309@gmail.com',
  phone: '+91 7339459773',
  phoneHref: 'tel:+917339459773',
  linkedin: 'https://www.linkedin.com/in/vignesh-n14',
  github: 'https://github.com/Vignesh-N14',
  heroSummary:
    'Building responsive web applications with intuitive interfaces and reliable backend functionality.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  'I am a Computer Science and Engineering graduate with a foundation in full-stack web development. I enjoy building responsive, user-friendly applications that combine intuitive frontend interfaces with reliable backend functionality.',
  'Through academic projects, internship experience, and hands-on development, I have developed practical skills in Python, JavaScript, React, Django, and REST API development. I approach challenges with structured problem-solving, attention to detail, and a commitment to writing maintainable code.',
  'I am eager to contribute to collaborative development teams, apply my technical knowledge to real-world challenges, and continue growing as a Full-Stack Developer.',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'web',
    title: 'Web Technologies',
    items: [
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'Bootstrap', iconKey: 'bootstrap' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    items: [
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'Python', iconKey: 'python' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    items: [{ name: 'React', iconKey: 'react' }],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    items: [
      { name: 'Django', iconKey: 'django' },
      { name: 'Django REST Framework', iconKey: 'drf' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    items: [{ name: 'SQL', iconKey: 'sqlite' }],
  },
  {
    id: 'devtools',
    title: 'Development Tools',
    items: [{ name: 'Visual Studio Code', iconKey: 'vscode' }],
  },
  {
    id: 'productivity',
    title: 'Productivity Tools',
    items: [
      { name: 'Microsoft Word', iconKey: 'word' },
      { name: 'Microsoft Excel', iconKey: 'excel' },
      { name: 'Microsoft PowerPoint', iconKey: 'powerpoint' },
      { name: 'Canva', iconKey: 'canva' },
    ],
  },
];

export const SKILL_FILTER_TABS: SkillFilterTab[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'web', label: 'Web Technologies' },
  { id: 'languages', label: 'Programming Languages' },
  { id: 'frontend', label: 'Frontend Development' },
  { id: 'backend', label: 'Backend Development' },
  { id: 'database', label: 'Database' },
  { id: 'productivity', label: 'Productivity Tools' },
];

export const PROJECTMATE_DATA: FeaturedProject = {
  id: 'projectmate',
  title: 'ProjectMate',
  category: 'Full-Stack Web Application',
  caseStudyBadge: 'Python Full-Stack Development Final Project',
  description: [
    'ProjectMate is a full-stack project discovery and collaboration platform designed to connect developers based on their technical skills, interests, and project requirements.',
    'Built using React, Bootstrap, Django, Django REST Framework, and SQLite, the platform enables developers to create projects, define skill requirements, discover relevant opportunities, and collaborate through structured team workflows.',
    'It integrates skill verification, team management, task tracking, notifications, and GitHub repository integration to support collaboration throughout the project lifecycle.',
  ],
  problemSolved:
    'Finding compatible teammates and organizing collaborative software projects is difficult without structured skill matching, verified capabilities, and a shared workflow from project discovery through task execution.',
  proposedSolution:
    'Built a full-stack web application combining user authentication, developer profiles, skill verification, and availability management with skill-based developer matching, team join request handling, task tracking, notifications, and GitHub repository integration.',
  roleTitle: 'Python Full-Stack Development Final Project · Full-Stack Implementation',
  contributions: [
    'Built responsive frontend views using React, JavaScript, and Bootstrap for project discovery, developer profiles, and team workflows.',
    'Developed backend REST API endpoints with Python, Django, and Django REST Framework supporting user authentication, skill verification, developer matching, join requests, tasks, and notifications.',
    'Structured relational SQLite schemas linking user profiles, verified skills, availability windows, teams, tasks, and GitHub repository integrations.',
  ],
  architectureLayers: [
    {
      layer: 'Frontend Client',
      technologies: 'React · JavaScript · Bootstrap',
      responsibility: 'Responsive views for project discovery, skill profiles, team join requests, and task boards.',
    },
    {
      layer: 'Backend API',
      technologies: 'Python · Django · Django REST Framework',
      responsibility: 'REST API endpoints handling authentication, skill verification, developer matching, notifications, and GitHub repository integration.',
    },
    {
      layer: 'Database',
      technologies: 'SQLite',
      responsibility: 'Relational persistence for user profiles, verified skills, projects, teams, tasks, and activity history.',
    },
  ],
  developmentDetails: [
    'Frontend built with React, JavaScript, and Bootstrap for responsive project discovery, team dashboards, and skill profile management.',
    'Backend REST API architecture built with Python, Django, and Django REST Framework to manage authentication, skill-based matching, join requests, and task tracking.',
    'Relational data persistence powered by SQLite across user profiles, teams, tasks, notifications, and GitHub repository integrations.',
  ],
  features: [
    'User Authentication & Profile Management',
    'Skill Management',
    'Skill Verification & Assessments',
    'Project Creation & Discovery',
    'Skill-Based Developer Matching',
    'Team Join Request Management',
    'Team Management',
    'Developer Availability Management',
    'Task Management',
    'GitHub Repository Integration',
    'Notifications & Activity Tracking',
    'Developer Portfolio & Work History',
  ],
  techStack: [
    { name: 'React', iconKey: 'react' },
    { name: 'JavaScript', iconKey: 'javascript' },
    { name: 'Bootstrap', iconKey: 'bootstrap' },
    { name: 'Python', iconKey: 'python' },
    { name: 'Django', iconKey: 'django' },
    { name: 'Django REST Framework', iconKey: 'drf' },
    { name: 'SQLite', iconKey: 'sqlite' },
  ],
  learningOutcomes: [
    'Integrating a React and Bootstrap frontend with Django REST Framework endpoints.',
    'Designing relational SQLite schemas linking users, verified skills, availability windows, teams, and tasks.',
    'Structuring end-to-end developer workflows spanning project discovery, team join approvals, notifications, and portfolio history.',
  ],
  githubUrl: 'https://github.com/Vignesh-N14/projectmate',
};

export const PROJECTMATE_MODULE_GROUPS: ProjectMateModuleGroup[] = [
  {
    id: 'all',
    label: 'All Features',
    summary:
      'Core platform capabilities supporting developer discovery, team formation, project collaboration, and task execution.',
    features: PROJECTMATE_DATA.features,
  },
  {
    id: 'identity',
    label: 'Profiles & Skills',
    summary:
      'User authentication, developer profiles, skill verification, availability management, and portfolio history.',
    features: [
      'User Authentication & Profile Management',
      'Skill Management',
      'Skill Verification & Assessments',
      'Developer Availability Management',
      'Developer Portfolio & Work History',
    ],
  },
  {
    id: 'matching',
    label: 'Discovery & Teams',
    summary:
      'Discovering projects based on required skills and managing team formation and join requests.',
    features: [
      'Project Creation & Discovery',
      'Skill-Based Developer Matching',
      'Team Join Request Management',
      'Team Management',
    ],
  },
  {
    id: 'workflow',
    label: 'Tasks & GitHub',
    summary:
      'Team task management, GitHub repository integration, notifications, and activity tracking.',
    features: [
      'Task Management',
      'GitHub Repository Integration',
      'Notifications & Activity Tracking',
    ],
  },
];

export const SECONDARY_PROJECT_DATA: SecondaryProject = {
  id: 'android-pc-control',
  title: 'Android-Based PC Control System',
  category: 'Academic Project',
  categoryLabel: 'Academic Project · Concept & Simulation',
  caseStudyBadge: 'Academic Concept & Simulation Study',
  description:
    'An academic project focused on exploring remote PC control through an Android device using Wi-Fi and Bluetooth communication.',
  descriptionParagraphs: [
    'An academic project focused on exploring remote PC control through an Android device using Wi-Fi and Bluetooth communication.',
    'The project examined client–server architecture, socket programming, Android SDK tools, and wireless communication protocols to simulate mouse and keyboard interactions between Android and Windows environments.',
    'Through controlled simulation scenarios, the project provided practical insights into remote input handling, device communication, and cross-platform interaction.',
  ],
  overview:
    'A concept and simulation study examining remote PC control from an Android device using Wi-Fi and Bluetooth communication.',
  objective:
    'Standard desktop operation relies on physically attached peripherals; this academic study investigated how an Android smartphone can act as a wireless input interface for basic mouse and keyboard actions.',
  proposedSolution:
    'Modeled a client–server communication workflow in which an Android application transmits pointer movement and keystroke commands over local Wi-Fi sockets or Bluetooth pairing to a companion desktop listener in controlled simulation setups.',
  roleTitle: 'Academic Project · Concept & Simulation Study',
  contributions: [
    'Designed Android application concepts using Java and the Android SDK to represent remote mouse and keyboard actions.',
    'Investigated client–server socket programming workflows to model command transmission between Android and Windows environments.',
    'Evaluated local Wi-Fi and short-range Bluetooth communication approaches through controlled simulation scenarios.',
  ],
  architectureLayers: [
    {
      layer: 'Android Client',
      technologies: 'Java · Android SDK',
      responsibility: 'Captures pointer movements and keyboard input actions on the mobile device.',
    },
    {
      layer: 'Communication Layer',
      technologies: 'Wi-Fi · Bluetooth',
      responsibility: 'Handles short-range wireless command transmission between the handset and desktop.',
    },
    {
      layer: 'Input Simulation',
      technologies: 'Mouse & Keyboard',
      responsibility: 'Receives transmitted input commands to test remote mouse and keyboard behavior in Windows simulation setups.',
    },
  ],
  howItWorks:
    'In this conceptual workflow, an Android client sends mouse movement and keyboard input commands over a local Wi-Fi or Bluetooth connection to a companion PC listener. Socket programming principles were applied to model how input commands are transmitted, received, and interpreted across devices in controlled simulation setups.',
  explorationContext:
    'The project examined client–server architecture, socket programming, Android SDK tools, and wireless communication protocols in controlled Android-to-Windows simulation scenarios, rather than a production deployment.',
  features: [
    {
      title: 'Remote PC Control',
      description: 'Models controlling basic desktop operations through an Android device in a simulation study.',
    },
    {
      title: 'Mouse & Keyboard Simulation',
      description: 'Demonstrates basic pointer movement and keyboard input actions on a PC.',
    },
    {
      title: 'Wireless Communication',
      description: 'Evaluates Wi-Fi and Bluetooth communication channels between devices.',
    },
    {
      title: 'Socket Programming',
      description: 'Examines structured communication between Android and desktop systems using sockets.',
    },
  ],
  highlights: [
    'Examined client–server communication between Android devices and desktop systems.',
    'Simulated remote mouse and keyboard input through controlled interaction scenarios.',
    'Investigated socket programming and Android-based communication workflows.',
    'Examined Wi-Fi and Bluetooth communication approaches for remote device interaction.',
  ],
  keyConcepts: [
    'Remote PC control',
    'Wireless communication',
    'Simulated mouse and keyboard operations',
    'Socket programming',
    'Android-to-PC communication',
  ],
  protocols: ['Wi-Fi', 'Bluetooth', 'Socket Programming', 'Android SDK'],
  techStack: [
    { name: 'Java', iconKey: 'java' },
    { name: 'Android SDK', iconKey: 'android' },
    { name: 'Wi-Fi', iconKey: 'wifi' },
    { name: 'Bluetooth', iconKey: 'bluetooth' },
    { name: 'Socket Programming', iconKey: 'sockets' },
  ],
  learningOutcomes: [
    'Understanding client–server communication architectures.',
    'Applying socket programming concepts for network-based command transfer.',
    'Analyzing Android-to-PC interaction and remote input handling.',
    'Evaluating how wireless protocols support remote-control concepts.',
  ],
};

export const EXPERIENCE_DATA: ExperienceItem = {
  position: 'Full-Stack Web Development Intern',
  company: 'Dagslore Solutions',
  responsibilities: [
    'Developed responsive and user-friendly web pages using HTML, CSS, and JavaScript.',
    'Refined frontend layouts to support cross-device compatibility and performance.',
    'Implemented frontend modules and improved page layouts for better usability.',
    'Followed clean coding practices to improve code readability and maintainability.',
  ],
};

export const EDUCATION_DATA: EducationItem[] = [
  {
    institution: 'SNS College of Technology',
    location: 'Coimbatore',
    degree: 'B.E. in Computer Science and Engineering',
  },
  {
    institution: 'CIT Sandwich Polytechnic College',
    location: 'Coimbatore',
    degree: 'Diploma in Computer Engineering',
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    issuer: 'NPTEL',
    title: 'Introduction to Industry 4.0 and Industrial Internet of Things',
  },
  {
    issuer: 'GUVI',
    title: 'Python',
  },
];

export const LANGUAGES_DATA: string[] = ['English', 'Tamil'];

export const CONTACT_SECTION_COPY = {
  heading: "Let's create something meaningful.",
  description:
    "Have a career opportunity, a project idea, or an interesting collaboration in mind? I'd love to connect and discuss how we can work together.",
} as const;
