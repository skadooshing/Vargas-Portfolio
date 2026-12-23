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
  // Shown as a badge in the hero. Set to "" to hide it.
  availability: "Open to part-time & freelance work",
  services: [
    {
      title: "Web apps",
      description:
        "Portals, dashboards, booking and request systems with logins and admin panels, built on Next.js and Supabase and deployed to Vercel.",
      tools: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    },
    {
      title: "Mobile apps",
      description:
        "Android apps in Flutter, from Figma screens to a working app with sign-in, photo uploads, maps, and a cloud backend.",
      tools: ["Flutter", "Dart", "Supabase", "Figma"],
    },
    {
      title: "Design & video",
      description:
        "Videos, graphics, and presentation materials for events and social media, plus UI design in Figma.",
      tools: ["Video editing", "Graphic design", "Figma"],
    },
  ],
  // "How I work" steps, shown under the services cards.
  process: [
    {
      title: "Talk it through",
      description:
        "A short call or chat about what you need, who will use it, and your deadline. No cost, no commitment.",
    },
    {
      title: "Scope and quote",
      description:
        "I send a written list of what I'll build, what's not included, a timeline, and a fixed price, so there are no surprises.",
    },
    {
      title: "Build in the open",
      description:
        "You get a working link early and regular updates as features land, so you can give feedback before anything is final.",
    },
    {
      title: "Handover",
      description:
        "You get the source code, logins, and a short guide for your team. I stay available for fixes after launch.",
    },
  ],
  summary:
    "I'm an IT graduate from Cagayan State University (Best Capstone, Academic Distinction, Academic Excellence, Leadership Award, Scholastic Award) and a finalist in the DICT Regional Pitching Competition. I build web and mobile systems that real offices use: DTI Region 2's InfoHub portal and PNP PRO 2's E-Sumbong crime-reporting app. I also make videos and graphics as DTI Region 2's Multimedia Artist, so I can handle both the build and the visuals. I'm currently taking my Master of Science in Information Technology (MSIT).",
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
        "Co-developed and launched DTIR2 InfoHub, the region's information and internal services portal for announcements, documents, hall and driver bookings, and IT requests. Provide IT support for the office's hardware, software, and network, and report monthly against DTI's IT performance indicators. Also handle PBIDC and NICC support services, fund liquidation, and procurement records.",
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
      degree: "Master of Science in Information Technology (MSIT)",
      logoUrl: "/csu.png",
      start: "2026",
      end: "Present",
    },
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
      caseStudy: {
        slug: "dtir2-infohub",
        role: "Co-developer (team of two)",
        client: "DTI Region 2",
        status: "Live",
        summary:
          "A public information site and a set of online services for DTI Region 2 staff, replacing paper forms and messages with one portal.",
        sections: [
          {
            heading: "The problem",
            paragraphs: [
              "DTI Region 2 needed one place for the public to find announcements, activities, press releases, and documents. Inside the office, booking a hall, requesting a driver, asking IT for help, or borrowing equipment ran on paper forms and messages, so it was hard to see what was free or where a request stood.",
            ],
          },
          {
            heading: "What we built",
            bullets: [
              "Public site: announcements, a calendar of activities, press releases, downloadable documents, an office directory, site-wide search, and accessibility options (text size, high contrast).",
              "Hall booking with live availability. A free slot is booked instantly, and the database itself rejects two bookings that overlap, even if two people click at the same moment.",
              "Driver requests that an admin approves and assigns, with a daily board showing which drivers are on a trip.",
              "IT service tickets with photo attachments and a full status flow: submitted, in progress, resolved, then closed by the requester or reopened.",
              "IT equipment requests based on the office's own paper forms. Approved requests print as the filled-in ICT request form and property pass slip.",
              "An admin panel where each admin signs in with their own account to manage content and approve requests.",
            ],
          },
          {
            heading: "Hard parts",
            bullets: [
              "Moving from local files to Supabase (PostgreSQL and storage) without losing content, using a migration script with a dry-run mode.",
              "Replacing one shared admin password with per-person accounts: hashed passwords, a forced password change on first sign-in, lockout after repeated failed logins, and sessions that end when a password is reset or an account is removed.",
              "Working within Vercel's upload size limit by capping file sizes and warning in the browser before the upload starts.",
            ],
          },
          {
            heading: "Result",
            paragraphs: [
              "The portal is live at dtir2infohub.vercel.app. Its staff directory holds 91 DTI Region 2 personnel, who now book halls and drivers, file IT tickets, and request equipment online and can track every request.",
            ],
          },
        ],
      },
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
        "A crime and incident reporting system built for PNP Police Regional Office 2. Citizens use the mobile app to file reports with photos and their GPS location, find the nearest police station and its hotline, and get push notifications as their report is handled. Officers monitor reports and print summaries from a web dashboard. Version 2 is in progress: a Flutter app on Supabase with a new Next.js dashboard for officers.",
      technologies: [
        "Ionic Angular",
        "Capacitor",
        "PHP",
        "Laravel",
        "MySQL",
        "Google Maps",
        "v2: Flutter",
        "v2: Supabase",
        "v2: Next.js",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/skadooshing/E-sumbong",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/e-sumbong-v2.png",
      video: "",
      caseStudy: {
        slug: "e-sumbong",
        role: "Full-stack developer",
        client: "PNP Police Regional Office 2",
        status: "v1 built · v2 in progress",
        gallery: {
          title: "Screens from v2",
          note: "Rendered from the Flutter app with sample data. Names, reports, and phone numbers are made up.",
          images: [
            { src: "/e-sumbong/1_login.png", caption: "Sign in" },
            { src: "/e-sumbong/2_home.png", caption: "Pick what happened" },
            { src: "/e-sumbong/3_report.png", caption: "Photos, GPS location, nearest station" },
            { src: "/e-sumbong/4_alerts.png", caption: "Track each report's status" },
            { src: "/e-sumbong/5_hotlines.png", caption: "Police hotlines across Region 2" },
          ],
        },
        summary:
          "A mobile app for citizens to report crimes and incidents, and a dashboard for the police officers who handle them.",
        sections: [
          {
            heading: "The problem",
            paragraphs: [
              "Reporting an incident to PRO 2 meant calling or going to a station, and citizens often didn't know which station was nearest or how to reach it. Officers had no single view of incoming reports to track and summarise.",
            ],
          },
          {
            heading: "What I built (v1)",
            bullets: [
              "A mobile app (Ionic Angular + Capacitor) where citizens file reports with photos and their GPS location.",
              "Nearest-station lookup with Google Maps, showing the station's hotline.",
              "Push notifications that tell citizens as their report moves along.",
              "A web dashboard where officers monitor incoming reports and generate and print summaries.",
              "The PHP backend and MySQL database behind both.",
            ],
          },
          {
            heading: "Version 2: Flutter + Supabase",
            paragraphs: [
              "I'm rebuilding the app in Flutter on Supabase, with a new Next.js dashboard for officers.",
            ],
            bullets: [
              "Database rules (row-level security) so citizens can only see their own reports, and officers and admins get only the access their role allows.",
              "Officers sign in as themselves on the dashboard, so the app never holds a key that could open the whole database.",
              "The dashboard updates live as new reports come in, without refreshing the page.",
              "Automated tests run against an in-memory fake backend, so the app can be tested without touching real data.",
            ],
          },
          {
            heading: "What I learned",
            paragraphs: [
              "v1 taught me the whole path from a citizen's phone to an officer's printout. For v2 I moved access rules into the database itself, so a mistake in the app can't expose other people's reports.",
            ],
          },
        ],
      },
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
      caseStudy: {
        slug: "pulse",
        role: "Solo developer",
        client: "Personal project",
        status: "Live",
        summary:
          "A drum machine and bass synth that runs in the browser. Every sound is generated live with code, with no audio files, frameworks, or build step.",
        sections: [
          {
            heading: "Why I built it",
            paragraphs: [
              "I wanted to see how far plain JavaScript and the browser's built-in audio engine could go. The rule was no samples and no libraries: every kick, snare, and bass note had to be built from oscillators, noise, and filters.",
            ],
          },
          {
            heading: "What it does",
            bullets: [
              "8 drum voices on a 16-step grid: kick, snare, clap, closed and open hats (a closed hat cuts off the open one, like a real kit), tom, cowbell, and a laser zap.",
              "A bass synth with a piano roll locked to a minor pentatonic scale in any of 12 keys, so every note fits.",
              "4 pattern banks that can be chained into a song. Switching patterns mid-playback waits for the end of the bar so the beat never stumbles.",
              "Export to WAV, rendered faster than real time.",
              "Songs are saved in the link itself, so sharing the URL shares the exact beat.",
              "Presets (House, Boom Bap, Trap, Breakbeat, Electro), a randomizer that knows where downbeats and backbeats go, a live spectrum visualizer, keyboard shortcuts, and screen-reader labels.",
            ],
          },
          {
            heading: "How the sounds are made",
            bullets: [
              "Kick: a sine wave that drops in pitch from 160 Hz to 42 Hz as it fades.",
              "Snare: a burst of filtered noise plus a short tone for the body.",
              "Clap: noise retriggered three times within 22 ms, the way several hands never clap at exactly the same moment.",
              "Cowbell: two square waves at 540 Hz and 800 Hz through a band-pass filter, the recipe of classic drum machines.",
              "Bass: a sawtooth through a resonant filter that sweeps down, with a sine underneath for weight.",
            ],
          },
          {
            heading: "Hard parts",
            bullets: [
              "Steady timing. JavaScript timers drift when the page is busy, so a lookahead scheduler books each note ahead of time on the audio hardware's own clock.",
              "Export that sounds exactly like playback. The same sound engine runs on an offline audio context that renders the whole song at once, and I wrote the WAV file encoder by hand.",
              "Fitting a whole song in a URL. Each drum track's 16 steps pack into 4 hex characters and each bass step into one, so all four patterns plus tempo, swing, and key fit in a short link.",
            ],
          },
          {
            heading: "Result",
            paragraphs: [
              "About 960 lines of plain JavaScript that run in any modern browser with nothing to install. Open the live demo, press Space, and it plays.",
            ],
          },
        ],
      },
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
