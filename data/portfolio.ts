import type {
  AboutProfile,
  Achievement,
  CareerJourneyMilestone,
  CertificationItem,
  EducationItem,
  EventInvolvement,
  ExperienceItem,
  HackathonAchievement,
  HackathonCaseStudy,
  JourneyMilestone,
  PersonalProfile,
  Project,
  TechnicalSkillCategory,
} from "@/types/portfolio";

export type { Project };

/**
 * Approved Technical Skills — exact list provided by PRIYANKA YADAV.
 * No proficiency ratings, percentages, years, or extra skills added.
 */
export const technicalSkillCategories: TechnicalSkillCategory[] = [
  {
    id: "programming-languages",
    category: "Programming Languages",
    shortNote: "Core syntax & logic",
    description:
      "The languages I rely on for problem solving, object-oriented programming, scripting, and writing structured database queries.",
    icon: "code",
    accent: "rose",
    skills: ["Java", "Python", "SQL"],
    appliedIn: "Used across coursework, algorithmic practice, data analysis, and relational database work.",
  },
  {
    id: "frontend-development",
    category: "Frontend Development",
    shortNote: "Interfaces & UX",
    description:
      "Technologies I use to design clean, responsive, and interactive web interfaces that adapt smoothly across desktop, tablet, and mobile screens.",
    icon: "layout",
    accent: "blush",
    skills: [
      "React",
      "JavaScript",
      "Next.js",
      "HTML",
      "CSS",
      "Responsive Web Design",
    ],
    appliedIn: "Powers the interfaces of MindCode, GroceryStockManager, EcoTrack, GrowthTrack, and this portfolio.",
  },
  {
    id: "backend-development",
    category: "Backend Development",
    shortNote: "APIs & server logic",
    description:
      "Server-side tools for handling application logic, structuring endpoints, and connecting frontend interfaces reliably with data and external services.",
    icon: "server",
    accent: "lavender",
    skills: ["Node.js", "Express.js", "REST APIs"],
    appliedIn: "Used for backend workflows and API communication in full-stack projects such as EcoTrack.",
  },
  {
    id: "database-core-cs",
    category: "Database & Core CS",
    shortNote: "Data & foundations",
    description:
      "Foundational computer science concepts and database tooling that shape how I model data, think through algorithms, and structure software.",
    icon: "database",
    accent: "sage",
    skills: ["Supabase", "DBMS", "DSA"],
    appliedIn: "Applied in MindCode's backend, MARG's database and Dijkstra-based routing, and core engineering study.",
  },
  {
    id: "tools-platforms",
    category: "Tools & Platforms",
    shortNote: "Workflow & utilities",
    description:
      "Practical tools and platform APIs that support version control, structured record management, and direct browser capabilities.",
    icon: "wrench",
    accent: "champagne",
    skills: ["Git", "Excel", "Browser APIs"],
    appliedIn: "Used for collaborative development with Git, dataset organization at Navigene, and camera scanning in GroceryStockManager.",
  },
  {
    id: "additional-skills",
    category: "Additional Skills",
    shortNote: "AI & communication",
    description:
      "Complementary strengths that help turn ideas into usable products and keep project teams aligned with clear, reusable documentation.",
    icon: "sparkles",
    accent: "peach",
    skills: ["AI API Integration", "Technical Documentation"],
    appliedIn: "Applied in MindCode and EcoTrack AI features, and refined while leading the university Documentation team.",
  },
];

export const aboutProfile: AboutProfile = {
  eyebrow: "ABOUT ME",
  heading: "A little about what I do.",
  summary:
    "I'm a third-year Computer Science Engineering student and full-stack developer passionate about building practical, user-focused digital experiences. I work with React, Next.js, Node.js and Supabase, and have built five web projects while exploring different areas of software development. Through hackathons, collaborative projects and leadership responsibilities, I've developed my problem-solving, technical and teamwork skills. I'm currently looking for opportunities to learn, contribute and grow as a software developer.",
  technicalFocus: [
    "Frontend Development",
    "Backend Development",
    "Database Management",
    "Problem Solving",
  ],
  academicStatus: "Third-year B.Tech Computer Science Engineering student",
  careerDirection: "Seeking a Software Development Internship",
};

/**
 * Editable milestones for the interactive 3D Career Journey Map.
 * Update descriptions, dates, or detail bullets here as more exact information is ready.
 */
export const careerJourneyMilestones: CareerJourneyMilestone[] = [
  {
    id: "my-beginning",
    phase: "01",
    categoryLabel: "My Beginning",
    title: "My Beginning",
    subtitle: "Computer Science Engineering journey",
    description:
      "Started pursuing Computer Science Engineering, building curiosity around how software shapes everyday digital experiences.",
    details: [
      "Currently a third-year Computer Science Engineering student.",
      "Focused on developing a strong engineering mindset alongside practical learning.",
    ],
    editablePrompt: "Add exact starting year, university milestone, or early story when ready.",
    icon: "compass",
    x: 112,
    y: 430,
    pathFraction: 0.0,
    mobileSide: "right",
  },
  {
    id: "learning-to-code",
    phase: "02",
    categoryLabel: "Learning to Code",
    title: "Learning to Code",
    subtitle: "Programming & technical foundations",
    description:
      "Built core foundations across full-stack web technologies, databases, and structured problem solving.",
    details: [
      "Core stack: React, Next.js, Node.js, and Supabase.",
      "Strengthening skills in Frontend Development, Backend Development, Database Management, and Problem Solving.",
    ],
    editablePrompt: "Add specific languages, coursework, or learning milestones when ready.",
    icon: "code",
    x: 274,
    y: 266,
    pathFraction: 0.21,
    mobileSide: "left",
  },
  {
    id: "building-projects",
    phase: "03",
    categoryLabel: "Building Projects",
    title: "Building Projects",
    subtitle: "Development projects & practical experience",
    description:
      "Applied engineering concepts by designing and building five web projects focused on usability and practical problem solving.",
    details: [
      "Built 5 web projects across different areas of full-stack development.",
      "Experienced with end-to-end UI implementation, API integration, and database-backed features.",
    ],
    editablePrompt: "Add individual project dates, highlights, or links when ready.",
    icon: "layers",
    x: 470,
    y: 378,
    pathFraction: 0.42,
    mobileSide: "right",
  },
  {
    id: "hackathon-journey",
    phase: "04",
    categoryLabel: "Hackathon Journey",
    title: "Hackathon Journey",
    subtitle: "Competitions, collaboration & achievements",
    description:
      "Collaborated in fast-paced hackathon environments, turning ideas into working prototypes under time constraints.",
    details: [
      "Top 8 Grand Finalists out of 800+ teams at HacXLerate 2026 (GrowthTrack, Hyderabad).",
      "Offline Grand Finale finalist at ByteBuilt 1.0 (MARG, Chandigarh University).",
    ],
    editablePrompt: "Add exact event names, dates, team roles, and outcomes when ready.",
    icon: "trophy",
    x: 658,
    y: 194,
    pathFraction: 0.63,
    mobileSide: "left",
  },
  {
    id: "leadership",
    phase: "05",
    categoryLabel: "Leadership",
    title: "Leadership",
    subtitle: "Documentation & student council responsibilities",
    description:
      "Contributed beyond code by coordinating people, organizing workflows, and supporting team communication.",
    details: [
      "Led a 6–7 member documentation team.",
      "Strengthened organization, clarity, and cross-team collaboration through student responsibilities.",
    ],
    editablePrompt: "Add exact role titles, tenure dates, and council details when ready.",
    icon: "users",
    x: 846,
    y: 306,
    pathFraction: 0.82,
    mobileSide: "right",
  },
  {
    id: "moving-forward",
    phase: "06",
    categoryLabel: "Moving Forward",
    title: "Moving Forward",
    subtitle: "Software development internship & career aspirations",
    description:
      "Actively seeking a software development internship to learn from experienced teams, contribute to real products, and keep growing.",
    details: [
      "Open to full-stack and software development internship opportunities.",
      "Eager to keep learning, ship meaningful software, and grow as a developer.",
    ],
    editablePrompt: "Update with preferred roles, availability, or next career goals when ready.",
    icon: "target",
    x: 1002,
    y: 142,
    pathFraction: 1.0,
    mobileSide: "left",
    stateTag: "current",
  },
];

export const personalProfile: PersonalProfile = {
  firstName: "PRIYANKA",
  lastName: "YADAV",
  fullName: "PRIYANKA YADAV",
  location: "Mumbai, India",
  phone: "+91-9137222131",
  phoneHref: "tel:+919137222131",
  identity: "Software Engineer | Computer Science Student | Developer",
  headline: "I turn curiosity into code, and ideas into impact.",
  intro:
    "I'm a Computer Science student passionate about building meaningful digital experiences, exploring technology, and turning ideas into practical software solutions.",
  email: "priyanka116yadav@gmail.com",
  githubUrl: "https://github.com/Priyankaaayadavvv",
  linkedinUrl: "https://www.linkedin.com/in/priyanka-yadav-1b3a7b338/",
  resumePath: "/resume/Priyanka_Yadav_Resume.pdf",
  portraitPath: "/images/priyanka.jpg",
};

export const navLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Education", id: "education" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Achievements", id: "achievements" },
  { label: "Certifications", id: "certifications" },
  { label: "Contact", id: "contact" },
] as const;

export const coreSkillsPreview = [
  "React & Next.js",
  "TypeScript & JavaScript",
  "Node.js & REST APIs",
  "Python & Java",
  "SQL & Supabase",
  "DSA & DBMS",
] as const;

/**
 * Approved Leadership & Professional Experience — exact facts provided.
 * Zero invented responsibilities, achievements, or metrics.
 */
export const experienceItems: ExperienceItem[] = [
  {
    id: "hospitality-head",
    role: "Hospitality Head",
    organization: "Student Council, Universal SkillTech University",
    period: "2026–2027",
    kind: "leadership",
    journeyNote: "Progression: Organizing Volunteer → Documentation Head → Hospitality Head",
    sourcePostUrl: "https://lnkd.in/p/dmmMEXAt",
    photos: [
      {
        src: "/images/leadership/hospitality-head/hosp-01.jpg",
        alt: "Universal SkillTech University Student Council Hospitality Head announcement for Priyanka Yadav",
        caption: "Hospitality Head announcement — Student Council",
        aspect: "landscape",
      },
      {
        src: "/images/leadership/hospitality-head/hosp-02.jpg",
        alt: "Official Letter of appointment as Hospitality Head dated 15/08/26",
        caption: "Official Appointment Letter — AY 2026–27 (15/08/26)",
        aspect: "portrait",
      },
      {
        src: "/images/leadership/hospitality-head/hosp-03.jpg",
        alt: "Priyanka Yadav receiving her Student Council appointment envelope on stage",
        caption: "Receiving Student Council appointment on stage",
        aspect: "portrait",
      },
    ],
    summary:
      "Coordinate hospitality-related student concerns with student representatives and college teams to support smooth events.",
    highlights: [
      "Coordinate hospitality-related student concerns with student representatives and college teams to support smooth events.",
      "Progressed through the Student Council from Organizing Volunteer to Documentation Head to Hospitality Head.",
      "Marked the start of this term during the Independence Day celebration at Universal SkillTech University.",
    ],
  },
  {
    id: "documentation-head",
    role: "Documentation Head",
    organization: "Universal SkillTech University, Mumbai",
    period: "2025–2026",
    kind: "leadership",
    sourcePostUrl: "https://lnkd.in/p/dPF9GGRd",
    photos: [
      {
        src: "/images/leadership/documentation-head/doc-02.jpg",
        alt: "Student Council group photograph at Universal SkillTech University",
        caption: "Student Council team — Universal SkillTech University",
        aspect: "landscape",
      },
      {
        src: "/images/leadership/documentation-head/doc-01.jpg",
        alt: "Priyanka Yadav receiving her Documentation Head appointment letter on stage",
        caption: "Receiving appointment letter on stage",
        aspect: "portrait",
      },
      {
        src: "/images/leadership/documentation-head/doc-03.jpg",
        alt: "Priyanka Yadav in blazer and university ID at Universal SkillTech University",
        caption: "On campus — Student Council documentation term",
        aspect: "portrait",
      },
    ],
    summary:
      "Led a team of 6–7 members to create and standardize documentation, knowledge bases and reports for university events.",
    highlights: [
      "Led a team of 6–7 members to create and standardize documentation, knowledge bases and reports for university events.",
      "Converted technical details from event and project teams into clear, structured and reusable documentation.",
    ],
  },
  {
    id: "navigene-intern",
    role: "Data Entry Intern",
    organization: "Navigene Genetic Science Pvt. Ltd.",
    period: "2024 (3 Months)",
    kind: "internship",
    summary:
      "Maintained user records and organized datasets in Microsoft Excel for accurate retrieval and reporting.",
    highlights: [
      "Maintained user records and organized datasets in Microsoft Excel for accurate retrieval and reporting.",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "mindcode",
    title: "MindCode",
    shortLabel: "AI Coding Practice",
    description:
      "Built an AI-powered coding practice platform that gives users real-time feedback on their solutions to improve logic and problem-solving. Designed interactive coding challenges with performance tracking and personalized learning assistance.",
    tags: ["React", "Supabase", "AI APIs"],
    stack: ["React", "Supabase", "AI APIs"],
    highlights: [
      "AI-powered coding practice platform giving real-time feedback on solutions to improve logic and problem-solving.",
      "Interactive coding challenges with performance tracking and personalized learning assistance.",
    ],
    accent: "lavender",
    universeAccent: "violet",
    liveUrl: "https://mind-code-gilt.vercel.app/",
    liveStatus: "verified",
    liveStatusNote:
      "Corrected live website verified (mind-code-gilt.vercel.app). Captures show the public landing page and feature overview; authenticated practice/dashboard views require sign-in.",
    visualType: "screenshots",
    screenshots: [
      {
        src: "/images/projects/mindcode-landing.png",
        alt: "MindCode live landing screen reading We don't just test code. We decode thinking.",
        caption: "MindCode live landing interface (mind-code-gilt.vercel.app)",
      },
      {
        src: "/images/projects/mindcode-overview.png",
        alt: "MindCode full overview showing hero, Beyond Code Evaluation features, and pricing tiers",
        caption: "MindCode public overview — features & sections",
      },
    ],
    featured: true,
  },
  {
    id: "grocerystockmanager",
    title: "GroceryStockManager",
    shortLabel: "Inventory & Billing",
    description:
      "Built an inventory management system for small shops with real-time stock tracking, low-stock alerts and integrated billing. Implemented camera-based product scanning to reduce manual data entry and errors.",
    tags: ["React", "JavaScript", "Browser APIs"],
    stack: ["React", "JavaScript", "Browser APIs"],
    highlights: [
      "Inventory management system for small shops with real-time stock tracking, low-stock alerts, and integrated billing.",
      "Camera-based product scanning to reduce manual data entry and errors.",
    ],
    accent: "pink",
    universeAccent: "amber-green",
    liveUrl: "https://grocery-stock-1.vercel.app/",
    liveStatus: "verified",
    liveStatusNote:
      "Live website verified (grocery-stock-1.vercel.app). The deployed app uses only a store emoji favicon rather than a graphic logo, so an original inventory/scan concept identity mark is displayed here (not an official pre-existing logo).",
    visualType: "grocerystock-logo",
    placeholderTitle: "GroceryStockManager Concept Mark",
    featured: true,
  },
  {
    id: "ecotrack",
    title: "EcoTrack",
    shortLabel: "Sustainability Platform",
    description:
      "Developed a sustainability platform where users track their carbon footprint and analyze environmental impact. Built interactive dashboards with AI-driven recommendations for progress tracking and community engagement.",
    tags: ["Next.js", "React", "Node.js", "AI APIs"],
    stack: ["Next.js", "React", "Node.js", "AI APIs"],
    highlights: [
      "Sustainability platform where users track their carbon footprint and analyze environmental impact.",
      "Interactive dashboards with AI-driven recommendations for progress tracking and community engagement.",
    ],
    accent: "blue",
    universeAccent: "emerald",
    liveUrl: "https://eco-track-lake-seven.vercel.app/",
    liveStatus: "verified",
    liveStatusNote:
      "Corrected live website verified. Shows the public landing page; authenticated dashboards require sign-in.",
    visualType: "screenshots",
    screenshots: [
      {
        src: "/images/projects/ecotrack-dashboard.png",
        alt: "EcoTrack live web interface showing Smarter Waste. Cleaner Campus. hero and feature highlights",
        caption: "Live public landing view (eco-track-lake-seven.vercel.app)",
      },
    ],
    featured: true,
  },
  {
    id: "growthtrack",
    title: "GrowthTrack",
    shortLabel: "Placement Readiness",
    description:
      "GrowthTrack is a student assessment and placement-readiness platform developed with Team Glitch Hunters. It monitors attendance, marks and student performance, with role-based dashboards for students, teachers, faculty, HODs and TPOs. Teachers can create action plans for students who need improvement, while the TPO can assess placement readiness.",
    tags: ["Role-Based Web Platform"],
    stack: ["Role-Based Web Platform"],
    highlights: [
      "Monitors attendance, marks, and student performance.",
      "Role-based dashboards for students, teachers, faculty, HODs, and TPOs.",
      "Teachers can create action plans for students who need improvement, while the TPO can assess placement readiness.",
    ],
    accent: "lavender",
    universeAccent: "cyan-violet",
    liveUrl: "https://grow-track-y5oq.vercel.app/",
    liveStatus: "verified",
    liveStatusNote:
      "Corrected live website verified (grow-track-y5oq.vercel.app). Developed with Team Glitch Hunters. Shows the public campus workspace selector; internal role dashboards require sign-in.",
    visualType: "growthtrack-ecosystem",
    screenshots: [
      {
        src: "/images/projects/growthtrack-landing.png",
        alt: "GrowthTrack live campus workspace selector showing Admin dashboard (Faculty, HOD, TPO) and Student dashboard",
        caption: "Live GrowthTrack platform landing (grow-track-y5oq.vercel.app) — role dashboards require sign-in",
      },
    ],
    presentationVideo: {
      title: "Watch Our Project Presentation",
      label: "Project Demo | Starts at 48:30",
      description:
        "Watch the recorded byteXL HacXLerate 2026 Grand Finale presentation from T-Hub Hyderabad, starting directly at 48:30 (2910s).",
      watchUrl: "https://www.youtube.com/watch?v=f4BHHlpUakU&t=2910s",
      embedUrl: "https://www.youtube.com/embed/f4BHHlpUakU?start=2910&rel=0",
      startSeconds: 2910,
      thumbnailSrc: "/images/hackathons/glitch-hunters/hacxlerate-stream-thumb.jpg",
      channelName: "byteXL",
    },
    placeholderTitle: "GrowthTrack Campus Ecosystem",
    featured: true,
  },
  {
    id: "marg",
    title: "MARG",
    shortLabel: "Emergency Routing",
    description:
      "Contributed to the database component of a predictive emergency traffic coordination solution. Used Dijkstra-based routing with priority scoring to support emergency route coordination.",
    tags: ["Database", "Dijkstra's Algorithm"],
    stack: ["Database", "Dijkstra's Algorithm"],
    highlights: [
      "Contributed to the database component of a predictive emergency traffic coordination solution.",
      "Used Dijkstra-based routing with priority scoring to support emergency route coordination.",
    ],
    accent: "pink",
    universeAccent: "emergency",
    liveStatus: "not-provided",
    liveStatusNote:
      "Live website not provided. Displaying an original concept visualization of priority-scored Dijkstra routing (not a dashboard screenshot).",
    visualType: "marg-network",
    featured: true,
  },
];

/**
 * Approved Hackathon Achievements & Event Involvement.
 * No invented dates, certificates, awards, or extra rankings.
 */
export const hackathonAchievements: HackathonAchievement[] = [
  {
    id: "glitch-hunters-hyderabad",
    title: "Glitch Hunters · HacXLerate 2026",
    rankBadge: "Top 8",
    result: "Top 8 Grand Finalists out of 800+ teams",
    location: "Hyderabad Round · HacXLerate 2026",
    description: "Top 8 Grand Finalists out of 800+ teams at byteXL HacXLerate 2026.",
    project: "GrowthTrack",
    accent: "burgundy",
  },
  {
    id: "marg-chandigarh",
    title: "MARG · ByteBuilt 1.0",
    rankBadge: "Grand Finale",
    result: "Top 100 → Top 40 → Offline Grand Finale",
    location: "Chandigarh University",
    description: "Predictive Emergency Traffic Coordination for Smarter Urban Mobility at ByteBuilt 1.0.",
    project: "MARG",
    accent: "amber",
  },
];

export const eventInvolvement: EventInvolvement[] = [
  {
    id: "pragyan-monkeytype",
    role: "Volunteer",
    event: "Monkeytype Typing Competition",
    fest: "Pragyan Tech Fest",
    description: "Assisted in organizing and managing the event.",
  },
];

/**
 * Verified Certifications Library — all 8 actual certificate files in `public/certificates/`.
 * Every filename, issue date, and Credly URL below is transcribed directly from the actual asset.
 * Certificates without a printed verification URL intentionally omit `credentialUrl`.
 */
export const certificationsList: CertificationItem[] = [
  {
    id: "mongodb-ai-data-strategy",
    title: "AI and Innovation: How MongoDB Enables a Resilient AI Strategy",
    issuer: "MongoDB",
    category: "AI & Data",
    fileType: "image",
    imagePath: "/certificates/mongodb-ai-data-strategy.webp",
    issuedDate: "17 Jul 2026",
    credentialUrl: "https://www.credly.com/go/ZVomVOHU",
    accent: "sage",
  },
  {
    id: "aws-cloud-developing",
    title: "AWS Academy Graduate – Cloud Developing",
    issuer: "AWS Academy",
    category: "Cloud",
    fileType: "image",
    imagePath: "/certificates/aws-cloud-developing.webp",
    issuedDate: "06 Feb 2026",
    credentialUrl: "https://www.credly.com/go/A5YWfHnT",
    accent: "peach",
  },
  {
    id: "aws-machine-learning-foundations",
    title: "AWS Academy Graduate – Machine Learning Foundations",
    issuer: "AWS Academy",
    category: "Machine Learning",
    fileType: "image",
    imagePath: "/certificates/aws-machine-learning-foundations.webp",
    issuedDate: "06 Mar 2026",
    credentialUrl: "https://www.credly.com/go/JtF53gco",
    accent: "champagne",
  },
  {
    id: "datacamp-machine-learning-engineer",
    title: "Machine Learning Engineer",
    issuer: "DataCamp",
    category: "Machine Learning",
    fileType: "image",
    imagePath: "/certificates/datacamp-machine-learning-engineer.webp",
    credentialUrl: "https://www.datacamp.com/courses/monitoring-machine-learning-concepts?utm_medium=organic_social&utm_campaign=sharewidget&utm_content=coursedetailpage",
    issuedDate: "02 Jul 2026",
    accent: "lavender",
  },
  {
    id: "cisco-ethical-hacker",
    title: "Ethical Hacker",
    issuer: "Cisco Networking Academy",
    category: "Cybersecurity",
    fileType: "image",
    imagePath: "/certificates/cisco-ethical-hacker.webp",
    issuedDate: "10 Jun 2025",
    accent: "slate",
  },
  {
    id: "datacamp-data-analyst-python",
    title: "Data Analyst in Python",
    issuer: "DataCamp",
    category: "Data Analysis",
    fileType: "image",
    imagePath: "/certificates/datacamp-data-analyst-python.webp",
    credentialUrl: "https://www.datacamp.com/completed/statement-of-accomplishment/course/456f09cc788b1e12a7187fb40452d8eb9a05ce06?utm_medium=organic_social&utm_campaign=sharewidget&utm_content=soa",
    issuedDate: "02 Jul 2025",
    accent: "rose",
  },
  {
    id: "nptel-constitution-law-public-administration",
    title: "Constitution Law and Public Administration in India",
    issuer: "NPTEL",
    category: "Law & Policy",
    fileType: "image",
    imagePath: "/certificates/nptel-constitution-law-public-administration.webp",
    issuedDate: "Jan–Apr 2026",
    credentialUrl: "https://nptel.ac.in/noc/E_Certificate/NOC26LW10S16130145604776852",
    accent: "champagne",
  },
  {
    id: "nptel-database-management-system",
    title: "Database Management System",
    issuer: "NPTEL",
    category: "Database",
    fileType: "pdf",
    imagePath: "/certificates/nptel-database-management-system.pdf",
    issuedDate: "Jul–Sep 2026",
    credentialUrl: "https://nptel.ac.in/verify/NOC-FN7H-DSFX-7F7B7",
    accent: "sage",
  },
];

/**
 * Approved Education — exact facts provided.
 * Zero invented subjects, grades, or academic achievements.
 */
export const educationItems: EducationItem[] = [
  {
    id: "btech-cse",
    degree: "B.Tech, Computer Science Engineering",
    institution: "Universal SkillTech University",
    location: "Mumbai",
    period: "2024–2028",
    metricLabel: "CGPA",
    metricValue: "8.23",
    status: "Ongoing",
    accent: "cyan",
  },
  {
    id: "hsc-12th",
    degree: "Higher Secondary Education (HSC – 12th)",
    institution: "Reena Mehta Junior College",
    location: "Mumbai",
    period: "2022–2024",
    metricLabel: "Percentage",
    metricValue: "65%",
    status: "Completed",
    accent: "violet",
  },
];

/**
 * Interactive Hackathon Case Studies — strictly grounded in confirmed facts & genuine existing photos.
 */
export const hackathonCaseStudies: Record<HackathonCaseStudy["id"], HackathonCaseStudy> = {
  "glitch-hunters-hyderabad": {
    id: "glitch-hunters-hyderabad",
    title: "HacXLerate 2026 — Hyderabad Round",
    location: "Hyderabad",
    rankBadge: "Top 8",
    result: "Top 8 Grand Finalists out of 800+ teams",
    team: "Glitch Hunters",
    projectName: "GrowthTrack",
    themeAccent: "cyan-violet",
    problem:
      "Academic teams needed a clearer, unified way to track student attendance, marks, and placement readiness across different campus roles so students needing support could be identified early.",
    overview:
      "GrowthTrack is a student assessment and placement-readiness platform built by Team Glitch Hunters for byteXL HacXLerate 2026. It brings students, teachers, faculty, HODs, and TPOs into dedicated role-based workspaces.",
    features: [
      "Top 8 Grand Finalists out of 800+ participating teams.",
      "Student assessment with attendance and marks tracking.",
      "Placement-readiness status and monitoring.",
      "Role-based dashboards for students, teachers, faculty, HODs, and TPOs.",
      "Teacher action plans to help students who need improvement.",
    ],
    contribution:
      "Team Glitch Hunters member building GrowthTrack (AI-Powered Student Analytics & Success Platform). Specific individual task breakdown can be expanded anytime.",
    liveUrl: "https://grow-track-y5oq.vercel.app/",
    projectScreenshots: [
      {
        src: "/images/projects/growthtrack-landing.png",
        alt: "GrowthTrack live campus workspace selector showing Admin dashboard and Student dashboard",
        caption: "Live GrowthTrack platform landing (grow-track-y5oq.vercel.app)",
      },
    ],
    presentationVideo: {
      title: "Watch Our Project Presentation",
      label: "Project Demo | Starts at 48:30",
      description:
        "Recorded live at T-Hub Hyderabad during the byteXL HacXLerate 2026 Grand Finale. Clicking play starts directly at 48:30 (2910s) — no autoplay with sound.",
      watchUrl: "https://www.youtube.com/watch?v=f4BHHlpUakU&t=2910s",
      embedUrl: "https://www.youtube.com/embed/f4BHHlpUakU?start=2910&rel=0",
      startSeconds: 2910,
      thumbnailSrc: "/images/hackathons/glitch-hunters/hacxlerate-stream-thumb.jpg",
      channelName: "byteXL",
    },
    eventPhotos: [
      {
        src: "/images/hackathons/glitch-hunters/gh-05.jpg",
        alt: "HacXLerate 2026 Grand Finale stage displaying GLITCH HUNTERS XL0177 — AI-Powered Student Analytics and Success Platform",
        caption: "Glitch Hunters Grand Finale stage presentation — HacXLerate 2026 (T-Hub Hyderabad)",
        aspect: "landscape",
      },
      {
        src: "/images/hackathons/glitch-hunters/gh-01.jpg",
        alt: "HacXLerate 2026 Grand Finalist glass trophy awarded October 25, 2026",
        caption: "HacXLerate 2026 Grand Finalist Trophy (byteXL · October 25, 2026)",
        aspect: "portrait",
      },
      {
        src: "/images/hackathon/hacxlerate-team.jpeg",
        alt: "Team Glitch Hunters holding the team sign on stage at HacXLerate 2026",
        caption: "Team Glitch Hunters on stage at HacXLerate 2026",
        aspect: "landscape",
      },
      {
        src: "/images/hackathons/glitch-hunters/gh-03.jpg",
        alt: "Glitch Hunters hackathon ID badges placed in front of the live GrowthTrack laptop screen",
        caption: "Team Glitch Hunters badges over the live GrowthTrack build",
        aspect: "portrait",
      },
      {
        src: "/images/hackathons/glitch-hunters/gh-09.jpg",
        alt: "Priyanka Yadav collaborating with her teammate during HacXLerate 2026",
        caption: "Live build collaboration during HacXLerate 2026",
        aspect: "portrait",
      },
      {
        src: "/images/hackathons/glitch-hunters/gh-06.jpg",
        alt: "Certificate of Excellence and trophy awarded to Priyanka Yadav, Glitch Hunters, HacXLerate 2026",
        caption: "Certificate of Excellence — Team Glitch Hunters (HacXLerate 2026)",
        aspect: "portrait",
      },
    ],
    missingPhotoLabels: [],
  },
  "marg-chandigarh": {
    id: "marg-chandigarh",
    title: "ByteBuilt 1.0 — Chandigarh University",
    location: "Chandigarh University",
    rankBadge: "Grand Finale",
    result: "Top 100 → Top 40 → Offline Grand Finale",
    team: "MARG",
    projectName: "MARG",
    themeAccent: "emergency",
    problem:
      "Emergency vehicles face unpredictable delays when navigating congested urban intersections without coordinated, priority-aware routing across the road network.",
    overview:
      "MARG — Predictive Emergency Traffic Coordination for Smarter Urban Mobility — progressed through Top 100 selection, Top 40, and the Offline Grand Finale at ByteBuilt 1.0 (Chandigarh University).",
    features: [
      "Live GPS tracking for emergency route coordination.",
      "Intelligent routing using Dijkstra-based pathfinding with priority scoring.",
      "Emergency priority coordination and dynamic green corridors.",
      "Structured database layer supporting routing and coordination data.",
    ],
    contribution: "Contributed to the database component of the MARG solution.",
    eventPhotos: [
      {
        src: "/images/hackathons/marg/marg-02.jpg",
        alt: "Team MARG in front of the ByteBuilt 1.0 Build Summit 2026 banner at Chandigarh University",
        caption: "Team MARG at Chandigarh University — ByteBuilt 1.0 (Build Summit 2026)",
        aspect: "landscape",
      },
      {
        src: "/images/hackathons/marg/marg-10.jpg",
        alt: "Priyanka Yadav working on her laptop during the ByteBuilt 1.0 hackathon",
        caption: "Coding session at Chandigarh University — ByteBuilt 1.0",
        aspect: "portrait",
      },
      {
        src: "/images/hackathons/marg/marg-07.jpg",
        alt: "Dual laptops displaying the live MARG emergency routing code and map interface with team card",
        caption: "Live MARG routing code & emergency map build",
        aspect: "landscape",
      },
      {
        src: "/images/hackathons/marg/marg-09.jpg",
        alt: "Hackathon computer lab venue at Chandigarh University",
        caption: "Offline Grand Finale venue — Chandigarh University",
        aspect: "portrait",
      },
      {
        src: "/images/hackathons/marg/marg-05.jpg",
        alt: "Team MARG working together on laptops inside the ByteBuilt 1.0 hackathon lab",
        caption: "Team MARG building together during ByteBuilt 1.0",
        aspect: "landscape",
      },
      {
        src: "/images/hackathons/marg/marg-03.jpg",
        alt: "Team MARG receiving certificates with Chandigarh University organizers at ByteBuilt 1.0",
        caption: "Team MARG certificate ceremony — ByteBuilt 1.0",
        aspect: "landscape",
      },
    ],
    missingPhotoLabels: [],
  },
};

export const achievementsList: Achievement[] = [
  {
    id: "glitch-hunters-hacxlerate-2026",
    title: "Glitch Hunters — HacXLerate 2026",
    event: "byteXL HacXLerate 2026, Hyderabad",
    rank: "Top 8",
    year: "2026",
    project: "GrowthTrack",
    description:
      "Top 8 Grand Finalists out of 800+ teams building GrowthTrack (AI-Powered Student Analytics and Success Platform).",
    certificatePath: "/images/events/hacxlerate-certificate.jpg",
  },
  {
    id: "marg-bytebuilt",
    title: "MARG — ByteBuilt 1.0",
    event: "ByteBuilt 1.0, Chandigarh University",
    rank: "Offline Grand Finale",
    year: "2026",
    project: "MARG",
    description:
      "Progressed through Top 100 selection, Top 40, and the Offline Grand Finale with Predictive Emergency Traffic Coordination for Smarter Urban Mobility.",
  },
];

// Preserved string summary export for lightweight consumers
export const achievements = achievementsList.map(
  (item) => `${item.rank} — ${item.title}`
);

export interface JourneyPreviewNode extends JourneyMilestone {
  status: "completed" | "current" | "upcoming";
}

export const journeyPreviewNodes: JourneyPreviewNode[] = [
  {
    id: "ust-edu",
    phase: "01",
    year: "2024 – 2028",
    title: "B.Tech in Computer Science",
    category: "education",
    summary:
      "Pursuing Computer Science & Engineering at Universal SkillTech University, Mumbai (CGPA 8.23).",
    details: [
      "Core CS foundation in DSA, DBMS, Java, Python, and SQL",
      "Active participation in technical fests and team engineering projects",
    ],
    accent: "lavender",
    status: "completed",
  },
  {
    id: "navigene-intern",
    phase: "02",
    year: "2024",
    title: "Data Entry Intern · Navigene",
    category: "experience",
    summary:
      "Maintained user records and organized structured datasets in Microsoft Excel for accurate reporting.",
    details: [
      "3-month internship at Navigene Genetic Science Pvt. Ltd.",
      "Built precision with data sorting, filtering, and formula-driven workflows",
    ],
    accent: "blue",
    status: "completed",
  },
  {
    id: "hackathons-leadership",
    phase: "03",
    year: "2025 – 2026",
    title: "Hackathons & Campus Leadership",
    category: "hackathon",
    summary:
      "Competed at national hackathons while serving as Documentation Head (USTU) and Hospitality Head.",
    details: [
      "Top 8 Grand Finalists out of 800+ teams at HacXLerate 2026 (GrowthTrack, Hyderabad)",
      "Top 100 → Top 40 → Offline Grand Finale at ByteBuilt 1.0 (MARG, Chandigarh University)",
      "Led a 6–7 member documentation team standardizing university reports",
    ],
    accent: "pink",
    status: "completed",
  },
  {
    id: "fullstack-engineering",
    phase: "04",
    year: "2026 – Present",
    title: "Full-Stack & AI Product Builder",
    category: "project",
    summary:
      "Designing practical software products across AI learning, student analytics, and sustainability.",
    details: [
      "Built MindCode, GrowthTrack, EcoTrack, and GroceryStockManager",
      "Focused on clean UI architecture, accessibility, and software internships",
    ],
    accent: "lavender",
    status: "current",
  },
];
