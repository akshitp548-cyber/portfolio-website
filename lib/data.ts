// Portfolio data - can be easily replaced with database calls
export const portfolioData = {
  profile: {
    name: "CHITRANSH",
    roles: ["B.Tech CSE Student", "Aspiring Web Developer", "Learning Programming"],

    profileImage: "/images/profile.jpg",
    resumeUrl: "/Profile.pdf",
    socialLinks: {
      linkedin: "https://www.linkedin.com/inchitransh-73a9633b1",
      github: "https://github.com/akshitp548-cyber",
      twitter: "https://x.com/chitransh76063",
    },
  },
  about: {
   title: "Aspiring Developer and Computer Science Student",

description: [
"I am Chitransh, a B.Tech Computer Science student at Quantum University (2025–2029).",
"I am currently learning programming languages like C, C++, HTML, and CSS and building my foundation in web development.",
"I am passionate about technology and enjoy learning how software and websites are built.",
"My goal is to become a skilled software developer and build useful digital products in the future."
] ,
    image: "/images/about.jpg",
   highlights: [
{ label: "Current Role", value: "Student" },
{ label: "Learning", value: "Programming & Web Development" },
{ label: "University", value: "Quantum University" },
{ label: "Goal", value: "Software Developer" }
]
  },
  skills: [
{ name: "HTML", level: 60 },
{ name: "CSS", level: 55 },
{ name: "C", level: 50 },
{ name: "C++", level: 50 }
],
  projects: [
    {
      id: "1",
      title: "E-Commerce Platform",
      description:
        "A full-featured online shopping platform with real-time inventory, secure payments, and an intuitive admin dashboard.",
      image: "/images/project-1.jpg",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      githubUrl: "https://github.com/johndoe/ecommerce",
      liveUrl: "https://example.com",
    },
    {
      id: "2",
      title: "Task Management App",
      description:
        "A collaborative project management tool with real-time updates, team workspaces, and advanced analytics.",
      image: "/images/project-2.jpg",
      technologies: ["Next.js", "PostgreSQL", "WebSocket"],
      githubUrl: "https://github.com/johndoe/taskmanager",
      liveUrl: "https://example.com",
    },
    {
      id: "3",
      title: "AI Content Generator",
      description:
        "An AI-powered content creation tool that helps marketers generate engaging copy in seconds.",
      image: "/images/project-3.jpg",
      technologies: ["Python", "OpenAI", "React", "FastAPI"],
      githubUrl: "https://github.com/johndoe/ai-content",
      liveUrl: "https://example.com",
    },
  ],
  timeline: [
{
type: "education",
title: "B.Tech in Computer Science Engineering",
organization: "Quantum University",
location: "Roorkee, Uttarakhand",
startDate: "2025",
endDate: "2029",
description: [
"Currently pursuing Bachelor of Technology in Computer Science.",
"Learning programming and software development fundamentals."
]
}
],
  contact: {
    email: "akshitp548@gmail.com",
    phone: "+91 9719131830",
    location: "Saharanpur,uttar pradesh",
  },
}

// Type exports
export type PortfolioData = typeof portfolioData
export type Project = (typeof portfolioData.projects)[0]
export type TimelineItem = (typeof portfolioData.timeline)[0]
