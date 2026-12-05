import { resumeExperiences } from "@/data/resume";

export const config = {
  developer: {
    name: "Arjun",
    fullName: "Arjun M B",
    title: "Full Stack Developer",
    description:
      "Full-stack developer building pixel-perfect frontends and production APIs. Passionate about Next.js, Django REST Framework, Docker, and AWS.",
  },
  social: {
    github: "Arjunmb01",
    email: "arjunmb1176@gmail.com",
    location: "Bangalore, India",
  },
  about: {
    title: "About Me",
    description:
      "I am a Full-Stack Developer based in Bangalore, India. I build robust web applications, responsive interfaces, and scalable containerized APIs. My expertise spans JavaScript, TypeScript, Python, React, Next.js, Node.js/Express, and Django REST Framework. I have delivered production-grade solutions across healthcare, e-commerce, EdTech, and FinTech — deploying them on AWS with Docker. I enjoy writing clean, high-performance code and designing system architectures.",
  },
  experiences: resumeExperiences.map((experience) => ({
    position: experience.role,
    company: experience.company,
    period: experience.duration,
    location: experience.location,
    description: experience.highlights[0],
    responsibilities: experience.highlights,
  })),
  projects: [
    {
      id: 1,
      title: "MedixFlow",
      category: "Healthcare SaaS",
      technologies:
        "React, Node.js, Express, PostgreSQL, Socket.IO, WebRTC, Docker, AWS",
      image: "/images/medixflow.png",
      description:
        "A comprehensive healthcare SaaS and telemedicine booking platform. Features real-time video consultations, appointment scheduling, prescription tracking, and payment processing.",
      githubUrl: "https://github.com/Arjunmb01",
      liveUrl: "https://medix-flow-web.vercel.app/",
    },
    {
      id: 2,
      title: "SSK Handlooms",
      category: "E-commerce",
      technologies:
        "React, Next.js, Tailwind CSS, GSAP, Lenis, Framer Motion, Vercel",
      image: "/images/sskhandlooms.png",
      description:
        "A gorgeous, high-fidelity e-commerce marketplace for traditional handloom weavers. Features smooth scroll choreography, kinetic product decks, and interactive catalogs.",
      githubUrl: "https://github.com/Arjunmb01",
      liveUrl: "https://arjundev.vercel.app",
    },
    {
      id: 3,
      title: "InfinityTech",
      category: "Tech E-commerce",
      technologies:
        "HTML5, Tailwind CSS, Node.js, Express, Passport.js, Razorpay, MongoDB",
      image: "/images/infinitytech.png",
      description:
        "A full-featured technology e-commerce store with secure customer logins, interactive shopping carts, Razorpay payment processing, and order invoice management.",
      githubUrl: "https://github.com/Arjunmb01",
      liveUrl: "https://infinity-tech-6jin.vercel.app/",
    },
    {
      id: 4,
      title: "Chatify",
      category: "Real-time Chat",
      technologies:
        "React, Zustand, Node.js, Express, Socket.IO, MongoDB, Cloudinary",
      image: "/images/chatify.png",
      description:
        "A real-time messaging workspace platform. Includes user presence indicators, instant message delivery, multimedia attachment support, and active channel logs.",
      githubUrl: "https://github.com/Arjunmb01",
      liveUrl: "https://arjundev.vercel.app",
    },
  ],
  contact: {
    email: "arjunmb1176@gmail.com",
    github: "https://github.com/Arjunmb01",
    linkedin: "https://linkedin.com/in/arjun-mb",
    twitter: "https://x.com/arjundev",
    facebook: "https://facebook.com/arjundev",
    instagram: "https://instagram.com/arjundev",
  },
  skills: {
    develop: {
      title: "BACKEND & DEVOPS",
      description: "System design & server operations",
      details:
        "Building REST APIs with Node.js, NestJS and Django REST Framework. Designing PostgreSQL and MongoDB data models, testing integrations with Jest and Supertest, and deploying containerized services on AWS with CI/CD.",
      tools: [
        "Node.js",
        "Express.js",
        "NestJS",
        "Django",
        "Django REST Framework",
        "Docker",
        "AWS",
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "RabbitMQ",
        "Prisma",
        "Jest / Supertest",
        "Swagger / OpenAPI",
        "GitHub Actions",
      ],
    },
    design: {
      title: "FRONTEND ENGINEERING",
      description: "Pixel-perfect interfaces & clean user experience",
      details:
        "Translating Figma designs into reusable, accessible interfaces with React, Next.js and TypeScript. Working with server rendering, TanStack Query and Redux Toolkit, and improving performance through code splitting and Lighthouse audits.",
      tools: [
        "JavaScript",
        "TypeScript",
        "React.js",
        "Next.js",
        "Redux Toolkit",
        "TanStack Query",
        "Tailwind CSS",
        "Figma",
        "Accessibility",
        "GSAP",
        "Framer Motion",
        "HTML5",
      ],
    },
  },
};
