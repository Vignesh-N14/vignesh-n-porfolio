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

export interface FeaturedProject {
  id: string;
  title: string;
  category: string;
  description: string[];
  problemSolved: string;
  developmentDetails: string[];
  features: string[];
  techStack: SkillItem[];
}

export interface SecondaryProject {
  id: string;
  title: string;
  category: string;
  description: string;
  explorationContext: string;
  highlights: string[];
  protocols: string[];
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
  name: 'VIGNESH N.',
  displayName: 'VIGNESH N.',
  roleTitle: 'Computer Science Graduate | Aspiring Full Stack Developer',
  professionalTitle:
    'B.E. Computer Science and Engineering Graduate | Aspiring Full Stack Developer',
  location: 'Coimbatore, India',
  email: 'vignesh.n.0309@gmail.com',
  phone: '+91 7339459773',
  phoneHref: 'tel:+917339459773',
  linkedin: 'https://www.linkedin.com/in/vignesh-n14',
  heroSummary:
    'Building meaningful digital experiences while continuously exploring web technologies and full-stack development.',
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
  'An enthusiastic B.E. Computer Science and Engineering graduate aspiring to build a successful career in the technology industry. Passionate about developing innovative and meaningful solutions that enhance user experiences. I bring a strong foundation in analytical thinking and a proactive approach to learning and growth.',
  'I enjoy exploring web technologies, developing applications and continuously improving my technical skills. I am eager to contribute to impactful projects, collaborate with teams and grow as a developer.',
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
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Django', iconKey: 'django' },
      { name: 'Django REST Framework', iconKey: 'drf' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    items: [{ name: 'SQLite', iconKey: 'sqlite' }],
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
  { id: 'devtools', label: 'Development Tools' },
  { id: 'productivity', label: 'Productivity Tools' },
];

export const PROJECTMATE_DATA: FeaturedProject = {
  id: 'projectmate',
  title: 'ProjectMate',
  category: 'Full-Stack Web Application',
  description: [
    'ProjectMate is a collaborative project discovery and team-building platform designed to connect developers based on their skills and interests.',
    'Users can create projects, define required skills, discover opportunities, send join requests and form collaborative development teams.',
  ],
  problemSolved:
    'Finding compatible teammates and organizing collaborative software projects often lacks structured skill alignment. ProjectMate addresses this by connecting developers through defined project skill requirements, skill verification, availability matching, and organized join-request workflows.',
  developmentDetails: [
    'Frontend built with React, JavaScript, and Bootstrap for responsive project discovery, team dashboards, and skill profile management.',
    'Backend API architecture built with Python, Django, and Django REST Framework to manage authentication, skill-based matching, join requests, and task tracking.',
    'Relational data persistence powered by SQLite across user profiles, teams, tasks, notifications, and GitHub repository integrations.',
  ],
  features: [
    'User authentication and profiles',
    'Skill management',
    'Skill verification and assessments',
    'Project creation and discovery',
    'Skill-based matching',
    'Join request management',
    'Team management',
    'Availability management',
    'Task management',
    'GitHub repository integration',
    'Notifications and activity tracking',
    'Portfolio and work history',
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
};

export const PROJECTMATE_MODULE_GROUPS: ProjectMateModuleGroup[] = [
  {
    id: 'all',
    label: 'All Features',
    summary: 'Complete end-to-end platform architecture across profiles, matching, collaboration, and tracking.',
    features: PROJECTMATE_DATA.features,
  },
  {
    id: 'identity',
    label: 'Profiles & Skills',
    summary: 'Developer onboarding, skill profiles, availability windows, and portfolio history.',
    features: [
      'User authentication and profiles',
      'Skill management',
      'Skill verification and assessments',
      'Availability management',
      'Portfolio and work history',
    ],
  },
  {
    id: 'matching',
    label: 'Discovery & Teams',
    summary: 'Connecting contributors to active projects through skill-aligned matching and team requests.',
    features: [
      'Project creation and discovery',
      'Skill-based matching',
      'Join request management',
      'Team management',
    ],
  },
  {
    id: 'workflow',
    label: 'Tasks & GitHub',
    summary: 'Execution tracking, repository linkage, and team activity visibility.',
    features: [
      'Task management',
      'GitHub repository integration',
      'Notifications and activity tracking',
    ],
  },
];

export const SECONDARY_PROJECT_DATA: SecondaryProject = {
  id: 'android-pc-control',
  title: 'Android Based PC Control System',
  category: 'Academic Project',
  description:
    'Explored the concept of controlling PC functions remotely through Android using Wi-Fi and Bluetooth communication.',
  explorationContext:
    'This academic project focused on conceptual research and controlled simulation using socket programming, Android SDK tools, and mock setups across Android versions and Windows systems rather than a deployed production application.',
  highlights: [
    'Explored remote PC control concepts.',
    'Simulated basic mouse and keyboard functions.',
    'Studied socket programming and Android SDK tools.',
    'Examined cross-platform behavior using mock setups across Android versions and Windows systems.',
  ],
  protocols: ['Wi-Fi', 'Bluetooth', 'Socket Programming', 'Android SDK'],
};

export const EXPERIENCE_DATA: ExperienceItem = {
  position: 'Full-Stack Web Development Intern',
  company: 'Dagslore Solutions',
  responsibilities: [
    'Built responsive web pages using HTML, CSS and JavaScript.',
    'Focused on cross-device compatibility and performance.',
    'Practiced front-end implementation of multiple modules.',
    'Applied clean coding and optimization techniques to improve user experience.',
  ],
};

export const EDUCATION_DATA: EducationItem[] = [
  {
    institution: 'SNS College of Technology',
    location: 'Coimbatore',
    degree: 'B.E. Computer Science and Engineering',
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
  {
    issuer: 'PrepInsta',
    title: 'Power BI',
  },
];

export const LANGUAGES_DATA: string[] = ['English', 'Tamil'];

export const CONTACT_SECTION_COPY = {
  heading: "Let's create something meaningful.",
  description:
    "Have an opportunity, project idea or just want to connect? I'd be happy to hear from you.",
} as const;
