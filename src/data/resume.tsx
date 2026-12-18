import { Icons } from "@/components/icons";
import { BriefcaseIcon, FolderIcon, HomeIcon, MailIcon } from "lucide-react";

export const DATA = {
  name: "Patrick Vargas",
  initials: "PV",
  url: "https://vargas-portfolio.vercel.app/",
  location: "Tuguegarao City, Carig Sur",
  locationLink: "https://maps.app.goo.gl/LWsNuX4SZBTPpobdA",
  headline: "Full-Stack Developer & IT Officer",
  description:
    "Software developer based in Tuguegarao City, building practical web and mobile solutions for government and businesses.",
  // Shown one at a time in the hero, rotating every few seconds.
  currently: [
    "Rebuilding E-Sumbong as a Flutter app on Supabase, with a Next.js dashboard for officers.",
    "Working as IT Officer at DTI Region 2 and keeping the DTIR2 InfoHub running.",
    "Exploring AI: this site has a Gemini-powered assistant you can ask about my work.",
  ],
  stats: [
    { value: "4", label: "Certifications & trainings" },
    { value: "5", label: "Projects" },
    { value: "5", label: "Academic awards" },
    { value: "Finalist", label: "DICT Pitching Competition" },
  ],
  summary:
    "At the end of college, I decided to fully pursue my passion for technology and innovation—venturing into both Virtual Assistance and Software Development. Along the way, I earned Best Capstone, Academic Distinction, Academic Excellence, Leadership Award, and Scholastic Award, became a finalist in the DICT Regional Pitching Competition, and discovered my love for solving real-world problems through code. Today, I’m building a career that blends creativity, technical skill, and a drive to deliver impactful solutions.",
  avatarUrl: "/try.jpg",
  resumeUrl: "/Patrick_Vargas_Resume.pdf",
  skills: [
    {
      category: "Frontend",
      items: ["React", "Next.js", "TypeScript", "JavaScript", "Vue.js", "Tailwind CSS"],
    },
    {
      category: "Backend",
      items: ["PHP", "Laravel", "Node.js", "Python"],
    },
    {
      category: "Mobile & Desktop",
      items: ["Flutter", "C#", "Java", "VB.NET"],
    },
    {
      category: "Databases, Tools & CMS",
      items: ["MySQL", "PostgreSQL", "Supabase", "Git", "GitHub", "Docker", "WordPress", "Wix"],
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/#work", icon: BriefcaseIcon, label: "Experience" },
    { href: "/#projects", icon: FolderIcon, label: "Projects" },
    { href: "/#contact", icon: MailIcon, label: "Contact" },
  ],
  
  contact: {
    email: "vargas.patrickc@gmail.com",
    tel: "+639771610264",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/skadooshing",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/patrick-v1/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/patrikitiks_",
        icon: Icons.x,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:vargas.patrickc@gmail.com",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Department of Trade and Industry",
      href: "https://www.dti.gov.ph/",
      badges: [],
      location: "Regional Government Center, Carig Sur 3500 Tuguegarao City, Philippines",
      title: "IT Officer & PBIDC Admin",
      logoUrl: "/dti-new.png",
      start: "Oct 2025",
      end: "Present",
      description:
        "Co-developed and launched DTIR2 InfoHub, the region's information and internal services portal for announcements, documents, hall and driver bookings, and IT requests. Facilitates full liquidation of cash advances within prescribed time. Monitors fund liquidation and submit monthly report. Maintains proper procurement and financial records. Ensures uninterrupted provision of support services to PBIDC and NICC. Performs IT-related functions and submits monthly report based on the Key Performance Indicators set by DTI",
    },
    {
      company: "Codebility",
      href: "https://codebility.tech",
      badges: [],
      location: "Remote",
      title: "IT Admin",
      logoUrl: "/codebility logo.jpg",
      start: "Aug 2025",
      end: "November 2025",
      description:
        "Handle IT administration for Codebility's remote team: maintain internal systems, databases, and records, keep documentation up to date, prepare reports that leadership uses for decisions, and coordinate schedules and correspondence across distributed teams.",
    },
    {
      company: "Philippine National Police PRO 2",
      href: "https://www.facebook.com/pro2rpio/",
      badges: [],
      location: "Onsite",
      title: "Full Stack Developer",
      logoUrl: "/pnp.png",
      start: "Feb 2025",
      end: "Jun 2025",
      description:
        "Built E-Sumbong, PRO 2's citizen crime-reporting system. Developed the mobile app where citizens file reports with photos and GPS location and get the nearest police station's hotline, and the admin dashboard officers use to monitor incoming reports and generate and print summaries. Designed and managed the MySQL database behind both.",
    },
    {
      company: "Wix",
      badges: [],
      href: "https://wix.com",
      location: "Remote",
      title: "Wix Specialist",
      logoUrl: "/wix.png",
      start: "Nov 2024",
      end: "Dec 2024",
      description:
        "Designed and developed responsive, visually appealing websites using Wix Editor and Editor X. Implemented Wix Velo (Corvid) for dynamic functionality, including databases, custom forms, and interactive features.",
    },
    {
      company: "RareJob Philippines",
      href: "https://www.rarejob.com.ph/",
      badges: [],
      location: "Tokyo, Japan",
      title: "English as a Second Language Tutor",
      logoUrl: "/rj.png",
      start: "Apr 2023",
      end: "Oct 2023",
      description:
        "Developed and delivered customized lesson plans tailored to each student’s proficiency level and learning needs. Ensured a balanced mix of speaking, listening, reading, and writing activities. Utilized various online platforms and interactive teaching tools to enhance engagement and learning effectiveness",
    },
  ],
  education: [
    {
      school: "Cagayan State University",
      href: "https://csu.edu.ph/",
      degree: "Bachelor of Science in Information Technology Major in Programming",
      awards: [
        "Best Capstone",
        "Academic Distinction",
        "Academic Excellence",
        "Leadership Award",
        "Scholastic Award",
      ],
      logoUrl: "/csu.png",
      start: "2021",
      end: "2025",
    },
    {
      school: "University of Saint Louis Tuguegarao",
      href: "https://usl.edu.ph/",
      degree: "Humanities and Social Sciences",
      logoUrl: "/uslt.png",
      start: "2019",
      end: "2020",
    },
  ],
  projects: [
    {
      title: "DTIR2 InfoHub – Regional Information & Services Portal",
      href: "https://dtir2infohub.vercel.app/",
      dates: "Sep 2026 - Dec 2026",
      active: true,
      featured: true,
      description:
        "The official information hub and internal services portal for DTI Region 2, co-developed with a teammate and now live. The public site publishes announcements, a calendar of activities, press releases, downloadable documents, and an office directory, with site-wide search and accessibility options like text size and high contrast. Personnel sign in to book halls with live availability, request drivers, file IT service tickets, request IT equipment, and track their requests. Admins manage content and approve requests from a role-based admin panel with per-person accounts, and the database blocks double-booked halls.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Supabase",
        "PostgreSQL",
        "Vercel",
      ],
      links: [
        {
          type: "Live Site",
          href: "https://dtir2infohub.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/infohub.png",
      video: "",
    },
    {
      title: "Asset Tracking and Management System for Property, Plant & Equipment",
      href: "https://github.com/skadooshing/Development-of-Asset-Tracking-Management-of-Property-Plant-and-Equipment",
      dates: "Nov 2024 - Jan 2025",
      active: true,
      description:
        "A VB.NET desktop system for tracking an organization's Property, Plant & Equipment. It records each asset's serial number, location, condition, purchase date, and warranty; handles employee asset requests and approvals; and logs check-outs and returns with expected return dates and the item's condition on return, so every asset has an accountable owner.",
      technologies: [
        "Vb.Net",
        "MVC Architecture",
        "MySQL",
        ".Net Framework",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/skadooshing/Development-of-Asset-Tracking-Management-of-Property-Plant-and-Equipment",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/ppe2.png",
      video:
        "",
    },
    {
      title: "E-Sumbong – Digital Complaint and Incident Reporting System",
      href: "https://github.com/skadooshing/E-sumbong",
      dates: "Feb 2025 - Jun 2025",
      active: true,
      featured: true,
      description:
        "A crime and incident reporting system built for PNP Police Regional Office 2. Citizens use the mobile app to file reports with photos and their GPS location, find the nearest police station and its hotline, and get push notifications as their report is handled. Officers monitor reports and print summaries from a web dashboard. Now being rebuilt in Flutter on Supabase.",
      technologies: [
        "Next.js",
        "Ionic Angular",
        "MySQL",
        "Javascript",
        "Bootstrap",
        "PHP",
        "Laravel",
        "Capacitor",
        "Google Maps",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/skadooshing/E-sumbong",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/e-sumbong.png",
      video: "",
    },
    {
      title: "Pulse by PV – Browser Drum Machine & Bass Synth",
      href: "https://skadooshing.github.io/Pulse-by-PV/",
      dates: "Dec 2026",
      active: true,
      description:
        "A drum machine and bass synth that runs in the browser, with every sound synthesized live using the Web Audio API: no samples, frameworks, or build step. Features 8 drum voices, a bass piano roll locked to a scale, 4 chainable pattern banks, WAV export, and shareable songs stored in the link.",
      technologies: [
        "JavaScript",
        "Web Audio API",
        "Canvas",
        "HTML",
        "CSS",
      ],
      links: [
        {
          type: "Live Demo",
          href: "https://skadooshing.github.io/Pulse-by-PV/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/skadooshing/Pulse-by-PV",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/pulse.png",
      video: "",
    },
    {
      title: "ByteWave – Shopping Mobile App",
      href: "https://www.figma.com/design/0Te0yFoysFAyb9Joe8kxwQ/New_ByteWave?node-id=0-1&t=zkbshsrgU607zVfS-1",
      dates: "Design Mar 2023 · App Dec 2026",
      active: true,
      description:
        "An Android shopping app for ByteWave Technologies that I designed in Figma, then built in Flutter. Users can sign up and log in, browse products by category, view product details, manage a cart, edit their profile and photo, and send suggestions. Includes onboarding screens, a team page, and layouts tested on small screens and large text sizes.",
      technologies: [
        "Flutter",
        "Dart",
        "Android",
        "Figma",
        "UI/UX Design",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/skadooshing/bytewave",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Figma Design",
          href: "https://www.figma.com/design/0Te0yFoysFAyb9Joe8kxwQ/New_ByteWave?node-id=0-1&t=zkbshsrgU607zVfS-1",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/bytewave2.png",
      video:
        "",
    },
  ],
  hackathons: [
    {
      title: "Northern Cybersecurity Council Training",
      category: "certification",
      dates: "November 23-25, 2026",
      location: "Northern Cybersecurity Council",
      description:
        "Completed a three-day cybersecurity training covering current threats, security best practices, and ways to protect organizational systems and data.",
      image: "",
      links: [],
    },
    {
      title: "PHP Web Development Training",
      category: "certification",
      dates: "April 20-23, 2026",
      location: "Department of Information and Communications Technology (DICT)",
      description:
        "Completed a four-day PHP web development training by DICT, strengthening server-side programming skills for building dynamic, database-driven web applications.",
      image: "/DICT.png",
      links: [],
    },
    {
      title: "DICT Regional Pitching Competition",
      category: "event",
      dates: "December 12, 2025",
      location: "Tuguegarao City, Cagayan",
      description:
        "DERMAI is a proposed skincare platform concept that would use 3D modeling and AI image analysis to help detect persistent skin conditions from user-submitted images. It would also include a feature to verify skincare product legitimacy and FDA approval, aiming to promote safe product use. Potential beneficiaries include the Department of Trade and Industry (DTI) and Local Government Units (LGUs), supporting public health and consumer protection efforts.",
      image:
        "/DICT.png",
      links: [],
    },
    {
      title: "JavaScript Essentials",
      category: "certification",
      dates: "August 04, 2025",
      location: "Tuguegarao City, Cagayan",
      description:
        "Earned a Certificate in JavaScript Essentials, demonstrating proficiency in core programming concepts, syntax, and problem-solving techniques essential for building dynamic and interactive web applications.",
      image:
        "/cisco.png",
      links: [],
    },
    {
      title: "SPARK Training",
      category: "certification",
      dates: "July 28 - August 1, 2025",
      location: "Department of Information and Communications Technology (DICT)",
      description:
        "Completed DICT's five-day SPARK training program.",
      image: "/DICT.png",
      links: [],
    },
    {
      title: "International Convocation Series on Applied Science and Technology",
      category: "event",
      dates: "December 12th-13th, 2024",
      location: "Carig Sur, Tuguegarao City",
      description:
        "Presented DERMAI at the International Convocation Series (ICAST), showcasing its concept as an AI-powered dermatological analysis and product verification platform. The presentation highlighted its potential to assist users in detecting skin conditions through 3D modeling and verifying product authenticity, aligning with global trends in health technology innovation",
      image:
        "/images.jpg",
      links: [],
    },
  ],
} as const;
