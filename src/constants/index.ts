// Contains constant data for using in website

// Navbar Links
export const NAV_LINKS = [
  { id: "about", title: "About", link: null },
  { id: "capabilities", title: "Capabilities", link: null },
  { id: "experience", title: "Experience", link: null },
  { id: "projects", title: "Projects", link: null },
  { id: "education", title: "Education", link: null },
  { id: "contact", title: "Contact", link: null },
] as const;

// Quick Intro / Value Cards
export const VALUE_CARDS = [
  { title: "DATA", description: "Excel • Records • Analysis" },
  { title: "WEB", description: "Website • PHP • MySQL" },
  { title: "DIGITAL", description: "SEO • Social Media • Marketing" },
  { title: "CREATIVE", description: "Canva • Photoshop • Presentations" },
] as const;

// Capabilities
export const CAPABILITIES = [
  {
    title: "DATA & EXCEL",
    skills: ["Advanced Excel", "Data Entry", "Data Management", "Record Management", "Score & Result Management", "Sorting, Filtering & Reports"],
    description: "Organizing structured information and working with spreadsheets, records and reports accurately.",
  },
  {
    title: "DOCUMENTATION",
    skills: ["Documentation", "Creative Presentations", "Digital Documents", "Notices", "Reports", "Digital Content Writing"],
    description: "Creating clear, organized and professional documents and digital communication materials.",
  },
  {
    title: "WEBSITE MANAGEMENT",
    skills: ["Website Handling", "Content Management", "Website Updates", "PHP", "MySQL", "JavaScript"],
    description: "Managing website content and working with web technologies to build and maintain practical digital systems.",
  },
  {
    title: "SEO & DIGITAL MARKETING",
    skills: ["Google Search Optimization", "SEO", "Social Media Management", "Digital Marketing", "Ads Management"],
    description: "Improving online visibility and managing digital communication across web and social platforms.",
  },
  {
    title: "DESIGN & DIGITAL CONTENT",
    skills: ["Canva", "Adobe Photoshop", "Creative Presentations", "Posters", "Notices", "Social Media Creatives"],
    description: "Creating professional visual content for communication, announcements and digital platforms.",
  },
  {
    title: "PROGRAMMING & TOOLS",
    skills: ["Python", "JavaScript", "PHP", "MySQL", "Git", "GitHub"],
    description: "Technical foundation for building, managing and improving digital solutions.",
  },
] as const;

// Experiences
export const EXPERIENCES = [
  {
    title: "Web & Digital Operations",
    company_name: "WebD Business Solutions",
    iconBg: "#383E56",
    date: "2022 — Present",
    location: "Haldwani, Uttarakhand",
    points: [
      "Developed and managed websites for business and institutional requirements.",
      "Handled website content, page updates and digital information.",
      "Created professional posters, notices and digital creatives using Canva and Photoshop.",
      "Worked with structured data and Excel for organizing and managing information.",
      "Applied basic SEO practices to improve website structure and online visibility.",
      "Managed digital content and social media communication.",
      "Gained practical experience in solving day-to-day computer and digital workflow requirements.",
    ],
  },
] as const;

// Projects
export const PROJECTS = [
  {
    name: "Virtual Board",
    category: "Web",
    description: "An interactive virtual board application deployed on Netlify for collaborative and visual planning.",
    features: ["Interactive interface", "Digital whiteboard features", "Real-time updates"],
    tags: [
      { name: "Web", color: "blue-text-gradient" },
      { name: "App", color: "green-text-gradient" }
    ],
    image: "/images/projects/virtual-board.png",
    source_code_link: "",
    live_site_link: "https://fareed-virtual-board.netlify.app/",
  },
  {
    name: "Sports Participant & Score Management",
    category: "Data", // Used for filtering
    badge: "Demonstration Project",
    description: "An Excel-based system created to organize participant information, events, scores and results in a structured format.",
    features: ["Participant information", "Event-wise records", "Score entry", "Result management", "Ranking", "Sorting and filtering", "Summary reports"],
    tags: [{ name: "Advanced Excel", color: "green-text-gradient" }],
    image: "/images/projects/sports-score-management.png",
    source_code_link: "",
    live_site_link: "/projects/Sports_Participant_Score_Management.xlsx", // Download link
  },
  {
    name: "Website & Digital Management",
    category: "Web",
    description: "Developed website projects involving structured content, responsive layouts, forms, database integration and SEO-friendly website organization.",
    tags: [
      { name: "PHP", color: "blue-text-gradient" },
      { name: "MySQL", color: "blue-text-gradient" },
      { name: "JavaScript", color: "blue-text-gradient" },
      { name: "HTML", color: "pink-text-gradient" },
      { name: "CSS", color: "pink-text-gradient" }
    ],
    image: "/images/projects/website-management.png",
    source_code_link: "",
    live_site_link: "",
  },
  {
    name: "Digital Notice & Event Communication",
    category: "Design",
    description: "Created professional notices, posters and digital communication materials suitable for institutional announcements and events.",
    tags: [
      { name: "Canva", color: "green-text-gradient" },
      { name: "Adobe Photoshop", color: "blue-text-gradient" }
    ],
    image: "/images/projects/digital-notice.png",
    source_code_link: "",
    live_site_link: "",
  },
  {
    name: "Student / Administrative Management System",
    category: "Web",
    description: "A web-based management system designed to organize structured information and administrative records digitally.",
    features: ["Student records", "Course information", "Fee records", "Administrative dashboard", "Database management"],
    tags: [
      { name: "PHP", color: "blue-text-gradient" },
      { name: "MySQL", color: "blue-text-gradient" },
      { name: "HTML", color: "pink-text-gradient" },
      { name: "CSS", color: "pink-text-gradient" },
      { name: "JavaScript", color: "blue-text-gradient" }
    ],
    image: "/images/projects/student-management.png",
    source_code_link: "",
    live_site_link: "",
  },
  {
    name: "WebD Business Solutions",
    category: "Digital",
    description: "Selected websites and digital solutions developed through WebD Business Solutions.",
    tags: [
      { name: "Web", color: "blue-text-gradient" },
      { name: "Digital Solutions", color: "green-text-gradient" }
    ],
    image: "/images/projects/webd-business-solutions.png",
    source_code_link: "",
    live_site_link: "https://webd.co.in/",
  },
] as const;

// Education
export const EDUCATION = [
  {
    year: "2026",
    degree: "B.Sc. Mathematics",
    institution: "Kumaun University",
    college: "MBPG College, Haldwani",
    description: "Mathematical background supporting analytical thinking, numerical accuracy and structured problem solving.",
  },
  {
    year: "2023",
    degree: "Diploma in Computer Application",
    institution: "NIELIT",
    college: "",
    description: "",
  },
  {
    year: "2021",
    degree: "Senior Secondary — 12th",
    institution: "ABM Sr. Sec. School | CBSE",
    college: "",
    description: "",
  },
] as const;

// Skills
export const SKILLS_CATEGORIES = [
  {
    title: "Office & Data",
    skills: ["Advanced Excel", "Hindi & English Typing", "Documentation", "Record Management", "Creative Presentations"],
  },
  {
    title: "Digital & Marketing",
    skills: ["Google Search Optimization", "SEO", "Social Media Management", "Digital Marketing", "Ads Management"],
  },
  {
    title: "Web & Technical",
    skills: ["Website Handling", "PHP", "MySQL", "JavaScript", "Python", "Git", "GitHub"],
  },
  {
    title: "Design",
    skills: ["Canva", "Adobe Photoshop"],
  },
] as const;

// Languages & Typing
export const LANGUAGES = [
  {
    language: "English",
    proficiency: "Fluent",
    details: "Reading • Writing • Typing",
    typingSpeed: "75 WPM",
  },
  {
    language: "Hindi",
    proficiency: "Fluent",
    details: "Reading • Writing • Typing",
    typingSpeed: "25 WPM",
  },
] as const;

// Strengths
export const STRENGTHS = [
  { title: "Accuracy", description: "Careful handling of numerical and structured information." },
  { title: "Adaptability", description: "Quick to understand new software and workflows." },
  { title: "Problem Solving", description: "Focused on practical solutions rather than unnecessary complexity." },
  { title: "Organization", description: "Comfortable working with documents, records and digital information." },
  { title: "Multi-tasking", description: "Able to work across data, web and digital communication tasks." },
  { title: "Continuous Learning", description: "Actively developing technical and digital skills." },
] as const;

export const SOCIALS = [
  {
    name: "Linkedin",
    link: "https://www.linkedin.com/", // Add real link
  },
  {
    name: "GitHub",
    link: "https://github.com/Fareed129/",
  },
  {
    name: "WhatsApp",
    link: "https://wa.me/919837346352",
  },
] as const;
