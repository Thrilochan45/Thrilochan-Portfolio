export const profile = {
  name: "Kintali Thrilochan",
  title: "Software & Web Developer",
  email: "thrilochankintali205@gmail.com",
  phone: "+91 7416757426",
  location: "Andhra Pradesh, India",
  college: "Pragati Engineering College",
  degree: "B.Tech – Computer Science and Engineering",
  years: "2024–2028",
  cgpa: "8.3",
  summary:
    "Hardworking and dedicated Computer Science and Engineering student at Pragati Engineering College with a strong interest in software development, web technologies, and emerging technologies. Passionate about building practical solutions, solving problems, continuously learning new technologies, and contributing to meaningful technical projects.",
  intro:
    "Hardworking and dedicated B.Tech Computer Science and Engineering student at Pragati Engineering College with a strong interest in software and web development. Eager to grow professionally, solve problems, and contribute to meaningful technical projects.",
};

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/thrilochan-kintali-76337532b" },
  { label: "GitHub", href: "https://github.com/Thrilochan45" },
  { label: "LeetCode", href: "https://leetcode.com/u/24a31a05ih/" },
  { label: "HackerRank", href: "https://www.hackerrank.com/profile/24a31a05ih" },
] as const;

export type ProjectCategory = "Python & Systems" | "Games";
export interface Project {
  title: string;
  category: ProjectCategory;
  description: string;
  tech: string[];
  github: string;
}
export const projects: Project[] = [
  {
    title: "Hybrid QR Barcode Communication System",
    category: "Python & Systems",
    description:
      "Designed and developed a Hybrid QR-Barcode Communication System to enable efficient data encoding and retrieval using QR codes and traditional barcodes.",
    tech: [],
    github: "https://github.com/Thrilochan45/HYBRID_QR_BARCODE_COMMUNICATION_SYSTEM",
  },
  {
    title: "Event Management Python",
    category: "Python & Systems",
    description:
      "Developed a Python-based system to manage event registrations, schedules, and participant details with a simple and user-friendly approach.",
    tech: ["Python"],
    github: "https://github.com/Thrilochan45/Event-Management-Python",
  },
  {
    title: "Neon Flow: Physics Puzzle",
    category: "Games",
    description:
      "Designed Neon Flow: Physics Puzzle, a visually engaging, logic-based puzzle game for students and casual players.",
    tech: [],
    github: "https://github.com/Thrilochan45/Neon-Flow-Physics-Puzzle",
  },
];

export const experience = [
  {
    role: "Quantum Computing Internship",
    org: "Council for Skills and Competencies (CSC India)",
    meta: "APSCHE Student Internship Initiative",
    mode: "Remote",
    period: "May 2026 – July 2026",
    description:
      "Completed a Quantum Computing Internship, gaining exposure to fundamental concepts and applications of Quantum Computing.",
    tags: ["Quantum Computing", "Fundamentals", "Applications"],
  },
  {
    role: "Data Structures and Algorithms Internship",
    org: "BeeSkilled",
    meta: "Six-week online programme",
    mode: "Online",
    period: "6 Weeks",
    description:
      "Completed a six-week online internship in Data Structures and Algorithms, strengthening knowledge of fundamental data structures, algorithms, and problem-solving concepts.",
    tags: ["Data Structures", "Algorithms", "Problem Solving"],
  },
];

export const education = [
  { title: "B.Tech – Computer Science and Engineering", school: "Pragati Engineering College", period: "2024–2028", score: "CGPA 8.3", pct: 83 },
  { title: "Intermediate (12th Grade)", school: "Sri Chaitanya Vidya Niketan", period: "2022–2024", score: "74%", pct: 74 },
];

export const skills = [
  { group: "Programming Languages", items: ["Python", "Java", "JavaScript"] },
  { group: "Frontend", items: ["HTML", "CSS"] },
  { group: "Tools & Platforms", items: ["Git", "GitHub", "VS Code", "Eclipse", "PowerPoint", "Excel"] },
  { group: "Additional", items: ["Prompt Engineering"] },
  { group: "Soft Skills", items: ["Problem Solving", "Communication", "Teamwork", "Time Management"] },
];

export const certifications = [
  { name: "Salesforce Certified Platform Developer", issuer: "Salesforce", href: "https://drive.google.com/file/d/1SU9Tu3I-67xulNYaeW-FqPP4t96iH0Pw/view?usp=drivesdk" },
  { name: "Microsoft Certified: Fabric Data Engineer Associate", issuer: "Microsoft", href: "https://drive.google.com/file/d/19zb103xRWoSxkkvcILSypBnEIcd1XPeq/view?usp=drivesdk" },
  { name: "JavaScript (Intermediate) Skill Certificate", issuer: "HackerRank", href: "https://drive.google.com/file/d/1Ky5WzuEWTkJlXr4kIAb3YE7GvNwKppB4/view?usp=drivesdk" },
  { name: "LLM for Young Developers Foundational Course", issuer: "AICTE, IndiaAI, Meta & NASSCOM FutureSkills", href: "https://drive.google.com/file/d/1rnbvczIMdOBWJ9A1-sHwUgXd8lSMLHo1/view?usp=drivesdk" },
];

export const achievements = [
  "NPTEL Elite Certification in Privacy and Security in Online Social Media – 71%, IIT Madras, 2026.",
  "NPTEL Online Certification in Python for Data Science.",
  "Certificate of Merit for winning Excellence in Eloquence in the LSRW contest at Pragati Engineering College.",
  "Second Prize in Promotional Event (English Ads) at STRIDES, a national-level technical symposium.",
];
