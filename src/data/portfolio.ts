export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
] as const;

export const ABOUT_FACTS = [
  { label: "Education", value: "B.Tech, CSE – IoT" },
  { label: "Graduated", value: "2025" },
  { label: "Location", value: "Telangana, India" },
  { label: "Career interest", value: "Python Full Stack Development" },
] as const;

export const SKILLS = [
  { name: "Python", detail: "Programming language" },
  { name: "SQL", detail: "Database querying" },
  { name: "HTML & CSS", detail: "Web structure and styling" },
  { name: "JavaScript", detail: "Web development" },
  { name: "React, Node.js & Express.js", detail: "Full stack internship technologies" },
  { name: "MySQL", detail: "Relational database" },
  { name: "Arduino IDE", detail: "IoT development" },
  { name: "Sensor Integration", detail: "IoT systems" },
  { name: "Blender & Unity", detail: "3D modelling and VR" },
  { name: "MATLAB", detail: "Image processing project" },
] as const;

export const EXPERIENCE = [
  {
    period: "2023",
    role: "Full Stack Development Intern",
    org: "Swecha Organization",
    summary:
      "Developed full-stack web applications using React, Node.js, Express.js, and MySQL. Worked on website performance and security improvements through API optimizations.",
  },
  {
    period: "2023 – 2024",
    role: "Research Affiliate – IoT",
    org: "IIIT Hyderabad · College Research Affiliate Program",
    summary:
      "Collaborated on IoT research for smart urban infrastructure solutions. Designed and developed an IoT-based Intelligent Traffic Control System intended to optimize signal timing based on vehicle density and reduce congestion and waiting times.",
  },
] as const;

export const PROJECTS = [
  {
    code: "PROJECT 01",
    title: "Neural Network Based Encryption & Decryption",
    description:
      "Designed a neural-network-based system for encryption and decryption. The trained models generate encryption patterns to encode data and reconstruct the original data during decryption.",
    tags: ["Python", "Machine Learning", "Neural Networks"],
  },
  {
    code: "PROJECT 02",
    title: "Image Recognition",
    description:
      "Developed an image recognition system using preprocessing techniques including noise removal, normalization, and segmentation. Extracted image features and applied K-Nearest Neighbors (K-NN) classification.",
    tags: ["MATLAB", "Image Processing", "K-NN"],
  },
  {
    code: "PROJECT 03",
    title: "Virtual Reality Based 3D Animation",
    description:
      "Created 3D models, animations, and immersive VR environments. Integrated scenes into Unity and implemented interaction, navigation, and object manipulation, with attention to smooth VR performance.",
    tags: ["Blender", "Unity", "Virtual Reality"],
  },
] as const;

export const EDUCATION = [
  {
    period: "2021 – 2025",
    degree: "B.Tech – Computer Science Engineering (IoT)",
    institution: "Hyderabad Institute of Technology and Management",
    grade: "7.7 CGPA",
  },
  {
    period: "2019 – 2021",
    degree: "Intermediate – MPC",
    institution: "Sri Chaitanya Junior Kalashala",
    grade: "61.6 CGPA",
  },
  {
    period: "2019",
    degree: "SSC",
    institution: "Triveni Talent High School",
    grade: "9.0 CGPA",
  },
] as const;

export const CERTIFICATIONS = [
  {
    title: "Full Stack Web Development Basics",
    subtitle: "Certification listed in resume",
  },
  {
    title: "Python Programming Essentials",
    subtitle: "Certification listed in resume",
  },
] as const;

export const CONTACT_LINKS = [
  { label: "veerankiyashaswini@gmail.com", href: "mailto:veerankiyashaswini@gmail.com", icon: "mail" },
  { label: "+91 8790904666", href: "tel:+918790904666", icon: "phone" },
  { label: "Telangana, India", href: null, icon: "location" },
  {
    label: "LinkedIn · Yashaswini Veeranki",
    href: "https://www.linkedin.com/in/yashaswini-veeranki-541438289/",
    icon: "external",
  },
  {
    label: "GitHub · veerankiyasaswini-png",
    href: "https://github.com/veerankiyasaswini-png",
    icon: "external",
  },
] as const;