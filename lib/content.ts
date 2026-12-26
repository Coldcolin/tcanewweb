export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/programs", label: "Programs" },
  { href: "/community", label: "Community" },
  { href: "/techfair", label: "TechFair" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

export type ProgramTone = "gold" | "lilac" | "orange" | "sage" | "sky" | "blush";

export type Program = {
  slug: string;
  title: string;
  stack: string;
  summary: string;
  duration: string;
  level: string;
  tone: ProgramTone;
  surface: "navy" | "white";
};

export const programs: Program[] = [
  {
    slug: "frontend",
    title: "Frontend Engineering",
    stack: "ReactJS · Javascript · CSS",
    summary:
      "Build production-grade web interfaces with React, TypeScript, and modern tooling. Graduate with a portfolio of shipped projects.",
    duration: "6 Months",
    level: "Beginner–Intermediate",
    tone: "gold",
    surface: "navy",
  },
  {
    slug: "backend",
    title: "Backend Engineering",
    stack: "Node.js · Databases · APIs",
    summary:
      "Design scalable APIs and systems. Become proficient in Node.js, PostgreSQL, cloud infrastructure, and production best practices.",
    duration: "6 Months",
    level: "Beginner–Intermediate",
    tone: "lilac",
    surface: "white",
  },
  {
    slug: "product-design",
    title: "Product Design",
    stack: "UX · UI · Research",
    summary:
      "Master the full design process — from user research to high-fidelity prototypes — using Figma, design systems, and real-world case studies.",
    duration: "6 Months",
    level: "Beginner–Intermediate",
    tone: "orange",
    surface: "navy",
  },
  {
    slug: "product-management",
    title: "Product Management",
    stack: "Strategy · Roadmaps · Data",
    summary:
      "Learn to define strategy, prioritise ruthlessly, and ship products that users love. Go from idea to launch with frameworks used at top tech companies.",
    duration: "6 Months",
    level: "Beginner–Intermediate",
    tone: "sage",
    surface: "white",
  },
  {
    slug: "data-analytics",
    title: "Data Analytics",
    stack: "Python · SQL · Visualisation",
    summary:
      "Transform raw data into decisions. Learn Python, SQL, and BI tools to analyse, visualise, and communicate insights that drive business outcomes.",
    duration: "6 Months",
    level: "Beginner–Intermediate",
    tone: "sky",
    surface: "navy",
  },
  {
    slug: "quality-assurance",
    title: "Quality Assurance",
    stack: "Manual Testing · Automation · API Testing",
    summary:
      "Build better software through quality. Learn testing principles, automation, API testing, and quality practices to identify bugs, improve reliability, and deliver better digital products.",
    duration: "6 Months",
    level: "Beginner–Intermediate",
    tone: "blush",
    surface: "white",
  },
];

export const pillars = [
  { n: "01", lines: ["Community &", "Connections"], tone: "navy" as const },
  { n: "02", lines: ["Flexible", "Learning"], tone: "orange" as const },
  { n: "03", lines: ["Mentorship &", "Career Support"], tone: "navy" as const },
  { n: "04", lines: ["Industry-Led", "Curriculum"], tone: "coral" as const },
  {
    n: "05",
    lines: ["Practical", "Learning"],
    tone: "navy" as const,
    body: "From industry-led education and hands-on projects to mentorship, career support, and community, we create an experience designed to help you learn, build, and grow.",
  },
];

export const physicalTrack = [
  "6-months intensive training in Lagos",
  "Daily in-person collaboration with your cohort",
  "Intensive 1-on-1 mentorship",
  "Networking events, hackathons, and career fairs",
  "Portfolio development and career support",
  "Certification after training completion",
];

export const virtualTrack = [
  "6-months live online training",
  "Daily collaboration with your remote cohort",
  "Intensive 1-on-1 mentorship",
  "Virtual demo days, hackathons, and career fairs",
  "Portfolio development and career support",
  "Certification after training completion",
];

export const companies: { name: string; src?: string; width?: number; height?: number; className?: string }[] = [
  { name: "Kora", src: "/images/kora_logo.svg.png", width: 210, height: 90, className: "h-[50px]" },
  { name: "Afiari", src: "/images/Frame%201131.png", width: 368, height: 112, className: "h-[59px]" },
  { name: "Fincra", src: "/images/Frame%201132.png", width: 644, height: 195, className: "h-[53px]" },
  { name: "Irukka", src: "/images/Frame%201133.png", width: 383, height: 116, className: "h-[62px]" },
  { name: "Divest", src: "/images/Frame%201134.png", width: 267, height: 157, className: "h-[85px]" },
];

export const stats = [
  { value: "600+", label: "Students Trained" },
  { value: "800+", label: "Alumni Network" },
  { value: "40+", label: "Live Projects" },
  { value: "25+", label: "Community Events" },
  { value: "9", label: "Countries Represented" },
];

export const people = [
  {
    firstName: "Samuel K.",
    lastName: "Ujunwa",
    role: "Co-founder & CEO",
    tint: "bg-[#FFEDD6]",
    image: "/images/Frame%201240%20(3).png",
  },
  {
    firstName: "Cynthia C.",
    lastName: "Onyilimba",
    role: "Co-founder & COO",
    tint: "bg-lilac/30",
    image: "/images/Frame%201240.png",
  },
  {
    firstName: "Franklin",
    lastName: "Anozie",
    role: "Co-founder",
    tint: "bg-sage/40",
    image: "/images/Frame%201240%20(1).png",
  },
  {
    firstName: "Busayo",
    lastName: "Amoo",
    role: "Program Manager",
    tint: "bg-[#FFEDD6]",
    image: "/images/Frame%201240%20(1).png",
  },
  {
    firstName: "Colin",
    lastName: "Decorce",
    role: "Front-end Instructor",
    tint: "bg-sage/40",
    image: "/images/Frame%201240%20(4).png",
  },
  {
    firstName: "Aninku",
    lastName: "Joshua",
    role: "Back-end Instructor",
    tint: "bg-lilac/30",
    image: "/images/Frame%201240%202.png",
  },
  {
    firstName: "Ebuba",
    lastName: "Nweje",
    role: "Front-end Instructor",
    tint: "bg-sage/40",
    image: "/images/team/ebuba-nweje.jpg",
  },
  {
    firstName: "Cynthia",
    lastName: "Oguamanam",
    role: "Product Design Instructor",
    tint: "bg-[#FFEDD6]",
    image: "/images/photo%20(2).png",
  },
  {
    firstName: "Ahmed",
    lastName: "Isiaka",
    role: "Back-end Instructor",
    tint: "bg-lilac/30",
    image: "/images/photo%20(1).png",
  },
  {
    firstName: "Modesolaoluwa G",
    lastName: "Asemudara",
    role: "Social Media Manager",
    tint: "bg-sage/40",
    image: "/images/team/modesolaoluwa-asemudara.jpg",
  },
  {
    firstName: "Nneoma (Blessing)",
    lastName: "Ndukwe",
    role: "Product Management Instructor",
    tint: "bg-[#FFEDD6]",
    image: "/images/nneoma.jpeg",
  },
];

export const principles = [
  {
    n: "01",
    title: "Excellence",
    body: "We pursue excellence in everything we do, setting high standards for learning, innovation, and impact.",
    number: "text-lilac",
    icon: "bg-lilac/40",
    mark: "star",
  },
  {
    n: "02",
    title: "Continuous Growth",
    body: "We pursue excellence in everything we do, setting high standards for learning, innovation, and impact.",
    number: "text-sage",
    icon: "bg-sage/50",
    mark: "sprout",
  },
  {
    n: "03",
    title: "Collaboration",
    body: "We believe great things are built together. We learn, share, support, and grow through community.",
    number: "text-sky",
    icon: "bg-sky/40",
    mark: "people",
  },
  {
    n: "04",
    title: "Impact",
    body: "We turn knowledge into action, creating solutions, opportunities, and meaningful impact across Africa.",
    number: "text-gold",
    icon: "bg-gold/30",
    mark: "spark",
  },
];

export const aboutStory = [
  "Africa is home to some of the brightest and most ambitious minds in the world. But talent alone isn't enough. The right skills, practical experience, mentorship, and opportunities are what turn potential into impact.",
  "The Curve Africa was built to bridge that gap.",
  "We are a technology institution focused on helping people develop the practical skills and confidence to thrive in an evolving digital economy.",
  "Through industry-led learning, hands-on projects, mentorship, and a strong community, we create an environment where learners don't just study technology—they experience it, build with it, and grow through it.",
  "Our approach goes beyond the classroom. We believe meaningful learning happens when knowledge meets practice, when learners collaborate, and when they are surrounded by people who challenge them to become better.",
  "From aspiring professionals taking their first steps into tech to individuals looking to sharpen their skills and advance their careers, The Curve Africa exists to help people move from where they are to where they aspire to be.",
  "And as Africa's technology ecosystem continues to evolve, our story continues to grow—with every learner, every project, every connection, and every opportunity created.",
  "We're not just preparing people for the future of work. We're helping build the people who will shape it.",
];

export const heroChips = [
  { title: "Tech Community", body: "Learn, connect, grow", mark: "people" },
  { title: "Beyond the Classroom", body: "Where skills become opportunities", mark: "book" },
  { title: "Career-Driven", body: "Learn. Build. Earn.", mark: "spark" },
];

export const quotes = [
  {
    quote:
      "The Curve Africa is more than a learning program — it is a community that empowers growth, collaboration and impact, and I am grateful to remain part of its success story.",
    name: "Sultan Olaiere",
    cohort: "Cohort 1",
    role: "Backend Engineer at KoraPay",
    image: "/images/graduates/sultan-olaiere.jpg",
  },
  {
    quote:
      "The Curve Africa is a community that turns zero knowledge into real skills. It was my stepping stone into tech and I'm grateful to be part of its impact story.",
    name: "Augustine Okoye",
    cohort: "Cohort 5",
    role: "Software Engineer at Divest",
    image: "/images/graduates/augustine-okoye.jpg",
  },
  {
    quote:
      "Coming from a non-tech background, I was terrified. But The Curve community made me feel like I belonged. Now I work at a global company.",
    name: "Micheal Onyekachi",
    cohort: "Cohort 5",
    role: "Product Designer at QuickLah",
    image: "/images/graduates/micheal-onyekachi.jpg",
  },
];

export const homeImpact = {
  eyebrow: "Community Impact",
  title: "A movement, Not Just An Academy",
  body: "Every graduate becomes part of something bigger — an alumni network of builders, mentors, and founders reshaping what tech looks like across Africa.",
  stats: [
    { value: "600+", label: "Students Trained" },
    { value: "800+", label: "Alumni Network" },
    { value: "40+", label: "Live Projects" },
    { value: "25+", label: "Community Events" },
    { value: "3", label: "Countries Represented" },
  ],
  photos: [
    { src: "/images/Frame%201142%20(2).png", alt: "A class listening to a lesson", width: 1912, height: 2003 },
    { src: "/images/Image%20(Students%20collaborating).png", alt: "A community event", width: 567, height: 472 },
    { src: "/images/Image%20(Alumni%20meetup).png", alt: "An alumni meetup", width: 851, height: 708 },
  ],
};

export const techFairCards = [
  {
    title: "About The Tech Fair",
    body: "See what the Tech Fair is about, why it exists, and the people and ideas it brings together.",
    href: "/techfair",
  },
  {
    title: "Highlights",
    body: "Catch the biggest moments, from inspiring talks and demos to hands-on sessions and showcases.",
    href: "/techfair",
  },
  {
    title: "Sponsors",
    body: "See the people, projects, sessions, and moments that made the Tech Fair memorable.",
    href: "/techfair",
  },
  {
    title: "Gallery Preview",
    body: "Meet the organizations supporting the Tech Fair, helping make the experience possible.",
    href: "/gallery",
  },
];

export const sponsors = [
  { name: "Kora", src: "/images/fair-sponsors/kora_logo.svg.png", width: 304, height: 124, className: "h-[31px]" },
  { name: "Fincra", src: "/images/fair-sponsors/Frame%201189.png", width: 380, height: 129, className: "h-[33px]" },
  { name: "Divest", src: "/images/fair-sponsors/Frame%201186.png", width: 380, height: 96, className: "h-[33px]" },
  {
    name: "Swappid",
    src: "/images/fair-sponsors/Frame%201200.png",
    width: 472,
    height: 116,
    className: "h-8",
  },
  {
    name: "icakes",
    src: "/images/icakes.png",
    width: 280,
    height: 80,
    className: "h-8",
  },
  {
    name: "nextinventix",
    src: "/images/nextinvent.png",
    width: 280,
    height: 80,
    className: "h-8",
  }
];

export const faqs = [
  {
    question: "Is registration currently open?",
    answer: "Cohorts open in rounds. Join the waitlist and we write when the next application window starts. Training is free.",
  },
  {
    question: "When is the next cohort?",
    answer: "Dates go out to the waitlist. Classes run in Lagos, with a virtual track for people learning from anywhere on the continent.",
  },
  {
    question: "What courses do you offer?",
    answer: "Frontend Engineering, Backend Engineering, Product Design, Product Management, Data Analytics, and Quality Assurance. Each program runs for six months.",
  },
  {
    question: "What are the admission requirements?",
    answer: "You can start as a beginner. Tracks are built for secondary-school graduates, university graduates, and working professionals.",
  },
  {
    question: "Where are you located?",
    answer: "Physical classes are at Umuze House, 12A, Oshodi, By Coconut B/Stop, Tincan Island, Apapa, Lagos. The virtual track is open across the continent.",
  },
];

export const contactDetails = {
  address: ["Umuze House, 12A, Oshodi, By Coconut B/Stop, Tincan Island, Apapa, Lagos, Nigeria"],
  email: "thecurveafrica@gmail.com",
  phone: "+234 900 000 0000",
};

export const footerColumns: { title: string; links: { label: string; href?: string }[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "Product Design", href: "/programs/product-design" },
      { label: "Product Management", href: "/programs/product-management" },
      { label: "Frontend", href: "/programs/frontend" },
      { label: "Backend", href: "/programs/backend" },
      { label: "Data Analytics", href: "/programs/data-analytics" },
      { label: "Quality Assurance", href: "/programs/quality-assurance" },
    ],
  },
  {
    title: "Learning",
    links: [
      { label: "Live Classes" },
      { label: "Mentorship" },
      { label: "Career Support" },
      { label: "Student Portal" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Tech Fair", href: "/techfair" },
      { label: "Alumni" },
      { label: "Events" },
      { label: "Meetups" },
    ],
  },
];

export const footerLegal: { title: string; links: { label: string; href?: string }[] } = {
  title: "Legal",
  links: [{ label: "Privacy Policy" }, { label: "Terms of Service" }],
};

export function programBySlug(slug: string) {
  return programs.find((program) => program.slug === slug);
}

export const programComparisons = [
  {
    program: "Product Design",
    duration: "6 Months",
    mode: "Physical",
    outcome: "Product Designer / UI/UX Designer",
    certificate: "Certificate",
  },
  {
    program: "Frontend Engineering",
    duration: "6 Months",
    mode: "Physical",
    outcome: "Frontend Engineer / Web Developer",
    certificate: "Certificate",
  },
  {
    program: "Backend Engineering",
    duration: "6 Months",
    mode: "Physical",
    outcome: "Backend Engineer / Software Developer",
    certificate: "Certificate",
  },
  {
    program: "Product Management",
    duration: "6 Months",
    mode: "Virtual",
    outcome: "Product Manager / Associate Product Manager",
    certificate: "Certificate",
  },
  {
    program: "Data Analytics",
    duration: "6 Months",
    mode: "Virtual",
    outcome: "Data Analyst / Business Analyst",
    certificate: "Certificate",
  },
  {
    program: "Quality Assurance",
    duration: "6 Months",
    mode: "Virtual",
    outcome: "QA Engineer / Software Tester",
    certificate: "Certificate",
  },
] as const;

export const programReasons = [
  {
    n: "01",
    title: "Learn by Building",
    body: "Don’t just watch tutorials. Work on practical projects that help you understand how things work in the real world.",
    tone: "bg-lilac/40 text-navy",
  },
  {
    n: "02",
    title: "Industry-Relevant Skills",
    body: "Learn tools, workflows, and skills that are actually used by professionals in today’s tech industry.",
    tone: "bg-sage/50 text-navy",
  },
  {
    n: "03",
    title: "Mentorship & Guidance",
    body: "Get support from experienced professionals who can help you improve your work, solve problems, and make better decisions.",
    tone: "bg-sky/40 text-navy",
  },
  {
    n: "04",
    title: "Build Your Portfolio",
    body: "Graduate with practical projects you can showcase when applying for internships, jobs, freelance opportunities, or further opportunities.",
    tone: "bg-gold/40 text-navy",
  },
] as const;

export const hiringPartners: { name: string; src?: string; width?: number; height?: number }[] = [
  { name: "Kora", src: "/images/kora_logo.svg.png", width: 210, height: 90 },
  { name: "Afiari", src: "/images/Frame%201131.png", width: 368, height: 112 },
  { name: "Fincra", src: "/images/Frame%201132.png", width: 644, height: 195 },
  { name: "Divest", src: "/images/Frame%201134.png", width: 267, height: 157 },
  { name: "Irukka", src: "/images/Frame%201133.png", width: 383, height: 116 },
  { name: "Swappid", src: "/images/fair-sponsors/Frame%201200.png", width: 472, height: 116 },
  { name: "CDcare" },
];

export type ProgramFaq = {
  question: string;
  answer: string;
};

export type CurriculumStep = {
  n: string;
  title: string;
  weeks: string;
};

export type ProgramDetail = {
  slug: string;
  headline: string;
  accent: string;
  body: string;
  mode: "Physical" | "Virtual" | "Physical & Virtual";
  level: string;
  tools: string[];
  outcomesHeading: string;
  outcomesBody: string;
  outcomes: string[];
  curriculumHeading: string;
  curriculumBody: string;
  curriculum: CurriculumStep[];
  capstone: string;
  capstoneMeta: string;
  quote: { text: string; name: string; role: string; image?: string };
  faqs: ProgramFaq[];
  image: string;
  imageAlt: string;
  heroImage: string;
  heroAlt: string;
};

const sharedProgramFaqs = {
  fullTime: {
    question: "Can I join while working full-time?",
    answer:
      "Yes. Classes are scheduled so you can keep a job. Physical and virtual tracks both include live sessions and work you can finish around a weekday.",
  },
  classDays: {
    question: "What are the class days and time",
    answer: "Classes run Monday, Wednesday, and Friday, 10:00 AM – 5:00 PM.",
  },
};

function toolsFaq(tools: string[]): ProgramFaq {
  return {
    question: "What tools do I need?",
    answer: `A laptop and a stable internet connection. We teach with ${tools.join(", ")}.`,
  };
}

export const programContact = {
  address: ["Umuze House, 12A, Oshodi, By Coconut B/", "Stop, Tincan Island, Apapa, Lagos, Lagos,", "Lagos"],
  whatsapp: "+234 813 647 5611",
  whatsappHref: "https://wa.me/2348136475611",
  phone: "+234 706 625 5710",
  phoneHref: "tel:+2347066255710",
};

export const programDetails: ProgramDetail[] = [
  {
    slug: "product-design",
    headline: "Master the Art of Designing Digital Experiences.",
    accent: "Experiences.",
    body: "Product Design is more than creating beautiful interfaces. It's about understanding people, identifying problems, and designing digital solutions that make everyday experiences better.",
    mode: "Physical",
    level: "Beginner",
    tools: ["Figma", "Google Form", "FigJam", "Google Doc", "Design systems"],
    outcomesHeading: "More than a Figma operator.",
    outcomesBody:
      "Great designers make complexity feel simple. You will learn the full process—from listening closely to users to shipping interfaces that solve meaningful business problems.",
    outcomes: [
      "Plan and run user research",
      "Build high-fidelity interfaces in Figma",
      "Create scalable design systems",
      "Prototype and test product ideas",
      "Present design decisions with confidence",
      "Publish a job-ready portfolio",
    ],
    curriculumHeading: "From curious beginner to confident Product Designer.",
    curriculumBody:
      "A focused 24-week progression built around practice, critique, and real product work, not passive tutorials.",
    curriculum: [
      { n: "01", title: "Design foundations", weeks: "Weeks 1–3" },
      { n: "02", title: "Research & product discovery", weeks: "Weeks 4–7" },
      { n: "03", title: "Interaction & interface design", weeks: "Weeks 8–13" },
      { n: "04", title: "Systems, testing & iteration", weeks: "Weeks 14–18" },
      { n: "05", title: "Capstone & career launch", weeks: "Weeks 19–24" },
    ],
    capstone: "Student's Project Defense",
    capstoneMeta: "Research · Product strategy · Mobile experience",
    quote: {
      text: "I stopped decorating screens and started solving problems. That shift changed my entire career.",
      name: "Princess Umez",
      role: "Product Designer, Kora",
    },
    faqs: [
      {
        question: "Do I need prior design experience?",
        answer: "No. The program starts from design foundations. You need curiosity, a laptop, and time to practise.",
      },
      sharedProgramFaqs.fullTime,
      toolsFaq(["Figma", "Google Form", "FigJam", "Google Doc", "Design systems"]),
      sharedProgramFaqs.classDays,
    ],
    image: "/images/programs/capstone-defense.png",
    imageAlt: "Students presenting a capstone project",
    heroImage: "/images/programs/product-design-hero.png",
    heroAlt: "Product design tools around a laptop and phone",
  },
  {
    slug: "frontend",
    headline: "Turn Your Coding Skills Into Digital Experiences",
    accent: "Experiences",
    body: "Learn to build responsive, interactive, and user-friendly websites from the ground up. Gain hands-on experience with modern frontend technologies and the practical skills to turn designs into seamless digital experiences",
    mode: "Physical & Virtual",
    level: "Beginner",
    tools: ["Figma", "React", "HTML & CSS", "Javascript", "VS Code"],
    outcomesHeading: "Create The Web, Shape The Future.",
    outcomesBody:
      "Turn creative ideas into functional digital experiences. Learn to build responsive, interactive, and user-friendly websites while mastering the tools and technologies that power the modern web.",
    outcomes: [
      "Build responsive websites with HTML and CSS",
      "Develop interactive interfaces with JavaScript.",
      "Build dynamic web applications with React.",
      "Work with APIs and external data.",
      "Apply modern frontend development practices.",
      "Build and showcase a job-ready portfolio.",
    ],
    curriculumHeading: "From curious beginner to confident Frontend Developer.",
    curriculumBody:
      "A focused 24-week progression built around hands-on coding, problem-solving, and real-world development, not passive tutorials.",
    curriculum: [
      { n: "01", title: "Frontend foundations", weeks: "Weeks 1–3" },
      { n: "02", title: "Web fundamentals & development", weeks: "Weeks 4–7" },
      { n: "03", title: "Responsive interfaces & component development", weeks: "Weeks 8–13" },
      { n: "04", title: "APIs, integration & optimisation", weeks: "Weeks 14–18" },
      { n: "05", title: "Capstone & career launch", weeks: "Weeks 19–24" },
    ],
    capstone: "Student's Project Defense",
    capstoneMeta: "Interface · Component system · Shipped feature",
    quote: {
      text: "The Curve Africa is a community that turns zero knowledge into real skills. It was my stepping stone into tech and I'm grateful to be part of its impact story.",
      name: "Augustine Okoye",
      role: "Software Engineer, Divest",
      image: "/images/graduates/augustine-okoye.jpg",
    },
    faqs: [
      {
        question: "Do I need prior coding experience?",
        answer: "No. We start from HTML, CSS, and JavaScript basics, then build up through practice.",
      },
      sharedProgramFaqs.fullTime,
      toolsFaq(["Figma", "React", "HTML & CSS", "Javascript", "VS Code"]),
      sharedProgramFaqs.classDays,
    ],
    image: "/images/programs/capstone-frontend.png",
    imageAlt: "Frontend students in a classroom session",
    heroImage: "/images/programs/frontend-hero.png",
    heroAlt: "Frontend tools around a laptop showing code and a webpage",
  },
  {
    slug: "backend",
    headline: "Build the Engine Behind the Interface.",
    accent: "Interface.",
    body: "Transform your problem-solving skills into powerful technical solutions. Learn to build robust server-side systems, manage data, develop APIs, and create the infrastructure behind modern digital products.",
    mode: "Physical & Virtual",
    level: "Beginner",
    tools: ["API", "NodeJs", "ExpressJs", "MongoDB", "MySQL"],
    outcomesHeading: "More than a VS code operator.",
    outcomesBody:
      "Power the technology behind great digital experiences. Learn to build secure, scalable, and efficient server-side applications, manage databases, and develop the systems that keep modern applications running.",
    outcomes: [
      "Build server-side applications and logic.",
      "Design and manage databases",
      "Develop and integrate RESTful APIs.",
      "Implement authentication and security.",
      "Handle data processing and server management.",
      "Build and showcase real-world backend projects.",
    ],
    curriculumHeading: "From curious beginner to confident Backend Developer.",
    curriculumBody:
      "A focused 24-week progression built around hands-on programming, problem-solving, and building real-world server-side applications, not passive tutorials.",
    curriculum: [
      { n: "01", title: "Backend foundations", weeks: "Weeks 1–3" },
      { n: "02", title: "Server-side development & databases", weeks: "Weeks 4–7" },
      { n: "03", title: "APIs, authentication & integrations", weeks: "Weeks 8–13" },
      { n: "04", title: "Security, scalability & performance", weeks: "Weeks 14–18" },
      { n: "05", title: "Capstone & career launch", weeks: "Weeks 19–24" },
    ],
    capstone: "Student's Project Defense",
    capstoneMeta: "API design · Data model · Production service",
    quote: {
      text: "The Curve Africa is more than a learning program — it is a community that empowers growth, collaboration and impact, and I am grateful to remain part of its success story.",
      name: "Sultan Olaiere",
      role: "Backend Engineer, KoraPay",
      image: "/images/graduates/sultan-olaiere.jpg",
    },
    faqs: [
      {
        question: "Do I need prior coding experience?",
        answer: "No. We start from programming foundations, then move into servers, databases, and APIs.",
      },
      sharedProgramFaqs.fullTime,
      toolsFaq(["API", "NodeJs", "ExpressJs", "MongoDB", "MySQL"]),
      sharedProgramFaqs.classDays,
    ],
    image: "/images/programs/capstone-backend.png",
    imageAlt: "A backend class listening to a lesson",
    heroImage: "/images/programs/backend-hero.png",
    heroAlt: "Backend tools around a laptop showing server code",
  },
  {
    slug: "product-management",
    headline: "Turn Ideas Into Successful Project Deliveries.",
    accent: "Deliveries.",
    body: "Learn to turn ideas into well-executed projects. Develop the skills to plan, organise, lead teams, manage resources, and deliver projects successfully from start to finish.",
    mode: "Virtual",
    level: "Beginner",
    tools: ["Jira", "Trello", "Asana", "Notion", "Design systems"],
    outcomesHeading: "From Vision to Successful Execution.",
    outcomesBody:
      "Turn ideas into successful project outcomes. Learn to plan, coordinate, and manage projects from initiation to completion while balancing resources, timelines, teams, and business objectives.",
    outcomes: [
      "Define project goals and requirements.",
      "Develop project plans and timelines.",
      "Manage resources, tasks, and deliverables.",
      "Coordinate teams and stakeholders.",
      "Track progress and manage project risks.",
      "Execute and present practical project work.",
    ],
    curriculumHeading: "From curious beginner to confident Product Manager.",
    curriculumBody:
      "A focused 24-week progression built around practical planning, team collaboration, and managing real-world projects, not passive tutorials.",
    curriculum: [
      { n: "01", title: "Product Management foundations", weeks: "Weeks 1–3" },
      { n: "02", title: "Project planning & execution", weeks: "Weeks 4–7" },
      { n: "03", title: "Agile methodologies & team collaboration", weeks: "Weeks 8–13" },
      { n: "04", title: "Risk management, monitoring & delivery", weeks: "Weeks 14–18" },
      { n: "05", title: "Capstone & career launch", weeks: "Weeks 19–24" },
    ],
    capstone: "Student's Project Defense",
    capstoneMeta: "Strategy · Roadmap · Launch story",
    quote: {
      text: "Coming from a non-tech background, I was terrified. But The Curve community made me feel like I belonged. Now I work at a global company.",
      name: "Micheal Onyekachi",
      role: "Product Designer, QuickLah",
      image: "/images/graduates/micheal-onyekachi.jpg",
    },
    faqs: [
      {
        question: "Do I need prior product experience?",
        answer: "No. We start from product and project foundations, then practise planning, delivery, and stakeholder work.",
      },
      sharedProgramFaqs.fullTime,
      toolsFaq(["Jira", "Trello", "Asana", "Notion", "Design systems"]),
      sharedProgramFaqs.classDays,
    ],
    image: "/images/programs/capstone-defense.png",
    imageAlt: "Students presenting a capstone project",
    heroImage: "/images/programs/product-management-hero.png",
    heroAlt: "Product management tools around a laptop showing a project board",
  },
  {
    slug: "data-analytics",
    headline: "Turn Raw Data Into Meaningful Insights.",
    accent: "Insights.",
    body: "Learn to collect, analyse, interpret, and visualise data to uncover patterns, solve problems, and make smarter, evidence-based decisions. Build practical skills using industry-relevant tools and real-world datasets.",
    mode: "Virtual",
    level: "Beginner",
    tools: ["Excel", "SQL", "Power BI", "Data analysis", "Visualisation"],
    outcomesHeading: "Discover the Story Behind the Data.",
    outcomesBody:
      "Turn raw data into meaningful insights. Learn to collect, clean, analyse, and interpret data to uncover patterns, solve business problems, and support smarter decision-making.",
    outcomes: [
      "Collect and organise relevant datasets.",
      "Clean and prepare data for analysis.",
      "Analyse data using Excel and SQL.",
      "Visualise insights with Power BI.",
      "Interpret findings and communicate insights.",
      "Build and showcase a data analytics portfolio.",
    ],
    curriculumHeading: "From curious beginner to confident Data Analyst.",
    curriculumBody:
      "A focused 24-week progression built around hands-on data exploration, analytical thinking, and turning real-world data into actionable insights, not passive tutorials.",
    curriculum: [
      { n: "01", title: "Data analysis foundations", weeks: "Weeks 1–3" },
      { n: "02", title: "Data collection, cleaning & preparation", weeks: "Weeks 4–7" },
      { n: "03", title: "Data analysis & visualisation", weeks: "Weeks 8–13" },
      { n: "04", title: "Reporting, interpretation & insights", weeks: "Weeks 14–18" },
      { n: "05", title: "Capstone & career launch", weeks: "Weeks 19–24" },
    ],
    capstone: "Student's Project Defense",
    capstoneMeta: "Question · Analysis · Decision",
    quote: {
      text: "The Curve Africa is a community that turns zero knowledge into real skills. It was my stepping stone into tech and I'm grateful to be part of its impact story.",
      name: "Augustine Okoye",
      role: "Software Engineer, Divest",
      image: "/images/graduates/augustine-okoye.jpg",
    },
    faqs: [
      {
        question: "Do I need prior data experience?",
        answer: "No. We start from spreadsheets, questions, and the basics of working with real datasets.",
      },
      sharedProgramFaqs.fullTime,
      toolsFaq(["Excel", "SQL", "Power BI", "Data analysis", "Visualisation"]),
      sharedProgramFaqs.classDays,
    ],
    image: "/images/programs/capstone-defense.png",
    imageAlt: "Students presenting a capstone project",
    heroImage: "/images/programs/data-analytics-hero.png",
    heroAlt: "Data analytics tools around a laptop showing charts",
  },
  {
    slug: "quality-assurance",
    headline: "Build better products through Quality Assurance.",
    accent: "Quality Assurance.",
    body: "Learn to test digital products, identify defects, and ensure software works as intended. Develop practical skills in software testing, test planning, bug reporting, and quality processes that help teams deliver reliable user experiences.",
    mode: "Virtual",
    level: "Beginner",
    tools: ["Functional Testing", "Performance Testing", "Security Testing", "Usability Testing"],
    outcomesHeading: "Thinking Beyond the Bugs.",
    outcomesBody:
      "Deliver better products through quality and precision. Learn to identify defects, evaluate software performance, and ensure digital products meet functional requirements and deliver reliable user experiences",
    outcomes: [
      "Understand software testing principles.",
      "Create test cases and test plans.",
      "Perform manual and functional testing.",
      "Identify, document, and track bugs.",
      "Explore automated testing tools and techniques.",
      "Execute and document real-world testing projects.",
    ],
    curriculumHeading: "From curious beginner to confident QA Engineer.",
    curriculumBody:
      "A focused 24-week progression built around practical testing, critical thinking, and ensuring the quality and reliability of real-world software, not passive tutorials.",
    curriculum: [
      { n: "01", title: "QA foundations", weeks: "Weeks 1–3" },
      { n: "02", title: "Software testing principles & methodologies", weeks: "Weeks 4–7" },
      { n: "03", title: "Manual testing & test automation", weeks: "Weeks 8–13" },
      { n: "04", title: "Bug tracking, reporting & quality optimisation", weeks: "Weeks 14–18" },
      { n: "05", title: "Capstone & career launch", weeks: "Weeks 19–24" },
    ],
    capstone: "Student's Project Defense",
    capstoneMeta: "Test plan · Automation · Release notes",
    quote: {
      text: "The Curve Africa is more than a learning program — it is a community that empowers growth, collaboration and impact, and I am grateful to remain part of its success story.",
      name: "Sultan Olaiere",
      role: "Backend Engineer, KoraPay",
      image: "/images/graduates/sultan-olaiere.jpg",
    },
    faqs: [
      {
        question: "Do I need prior testing experience?",
        answer: "No. We start from testing principles, then practise test cases, bug reports, and real product flows.",
      },
      sharedProgramFaqs.fullTime,
      toolsFaq(["Functional Testing", "Performance Testing", "Security Testing", "Usability Testing"]),
      sharedProgramFaqs.classDays,
    ],
    image: "/images/programs/capstone-defense.png",
    imageAlt: "Students presenting a capstone project",
    heroImage: "/images/programs/quality-assurance-hero.png",
    heroAlt: "Quality assurance tools around a laptop showing test results",
  },
];

export function programDetailBySlug(slug: string) {
  return programDetails.find((detail) => detail.slug === slug);
}

export const contactPage = {
  heroLead: "Good things often start",
  heroRest: "with a ",
  heroAccent: "conversation",
  heroImage: "/images/gallery/fair-stage-group.jpg",
  heroAlt: "The Curve Africa team on stage under Shaping Africa's Digital Future",
  eyebrow: "Contact Us",
  title: "Ready to start your journey?",
  body: "Whether you're applying, have questions, or want to partner with us — we'd love to hear from you.",
  address: "Umuze House, 12A, Oshodi, By Coconut B/Stop, Tincan Island, Apapa, Lagos, Lagos, Lagos",
  email: "thecurveafrica@gmail.com",
  whatsapp: "+234 813 647 5611",
  whatsappHref: "https://wa.me/2348136475611",
  phone: "+234 900 000 0000",
  phoneHref: "tel:+2349000000000",
  hoursDays: "Monday, Wednesday & Friday",
  hoursDayLines: ["Monday,", "Wednesday &", "Friday"],
  hoursTime: "10:00 AM – 5:00 PM",
  visitEyebrow: "Find Us",
  visitTitle: "Visit The Curve Africa",
  visitBody:
    "Ready to connect with us in person? Find The Curve Africa on the map, get directions to our hub, and come experience the space where people learn, create, connect, and grow.",
  visitAddressLines: [
    "Umuze House, 12A, Oshodi, By",
    "Coconut B/Stop, Tincan Island, Apapa,",
    "Lagos, Lagos",
  ],
  directionsLabel: "Get Direction",
  directionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=Umuze+House+12A+Oshodi+Apapa+Lagos",
  callLabel: "Place a Call",
  mapTitle: "The Curve Africa on the map",
  mapEmbed:
    "https://maps.google.com/maps?q=Umuze%20House%2C%2012A%2C%20Oshodi%2C%20Apapa%2C%20Lagos&z=16&output=embed",
};

export const communityPage = {
  eyebrow: "Our Community",
  titleLead: "More Than Learning.",
  titleSecond: "A Community That",
  titleAccent: "Moves You Forward.",
  body: "Join a network of curious minds, builders and professionals who learn, share ideas, collaborate and grow together.",
  overviewEyebrow: "Community Overview",
  overviewTitle: "Learning doesn't stop in the classroom.",
  overviewBody:
    "Our community brings students, alumni, instructors and industry professionals together to share knowledge, build relationships, exchange ideas and create opportunities.",
  values: [
    {
      title: "Connect",
      body: "Build meaningful relationships with people on similar journeys.",
      tone: "bg-lilac",
    },
    {
      title: "Grow",
      body: "Develop professionally and personally through community support.",
      tone: "bg-sage",
    },
    {
      title: "Collaborate",
      body: "Work together on ideas, projects and opportunities.",
      tone: "bg-sky",
    },
    {
      title: "Learn",
      body: "Share knowledge and learn from different experiences.",
      tone: "bg-gold/70",
    },
  ],
  alumniEyebrow: "Alumni Network",
  alumniTitle: "The journey doesn't end at graduation.",
  alumniBody:
    "Stay connected, build meaningful relationships and continue growing with a network that supports you beyond the classroom.",
  alumniHighlight: "Build meaningful relationships.",
  alumni: [
    {
      name: "Isaac Ugwuanya",
      role: "Backend Developer",
      title: "TCA Alumni President",
      image: "/images/community/isaac-ugwuanya.png",
      width: 774,
      height: 956,
      position: "object-top",
    },
    {
      name: "Amaka Ekeh",
      role: "Backend Developer - Fincra",
      title: "TCA Alumni Vice-President",
      image: "/images/community/amaka-ekeh.png",
      width: 774,
      height: 956,
      position: "object-top",
    },
  ],
  photos: [
    {
      src: "/images/community/community-gathering.jpg",
      alt: "The community gathered outdoors",
      position: "absolute top-1/2 left-1/2 h-auto w-[320%] max-w-none -translate-x-1/2 -translate-y-[62%]",
    },
    {
      src: "/images/community/community-picnic.jpg",
      alt: "Learners together under the roof at the alumni picnic",
      position: "h-full w-full object-cover object-center",
    },
    {
      src: "/images/community/community-circle.jpg",
      alt: "A close circle of the community",
      position: "h-full w-full object-cover object-center",
    },
  ],
};

export const techFairPage = {
  titleLead: "The Ultimate Gathering for",
  titleRest: "Tech ",
  accent: "Innovators.",
  intro:
    "One flagship annual event. World-class speakers, immersive workshops, and a curated startup showcase. Secure your spot to connect, learn, and build.",
  aboutEyebrow: "About The Tech Fair",
  aboutTitleLead: "<A Catalyst for Africa's",
  aboutTitleRest: "Tech Future./>",
  aboutBody:
    "The Curve Africa Tech Fair is our flagship annual event designed to bridge the gap between emerging tech talent and industry giants. We bring together developers, product leaders, designers, and visionary startups for high-impact learning and ecosystem building.",
  expectTitle: "What to Expect",
  expect:
    "At the event, you will gain actionable insights through hands-on workshops and panel sessions, connect directly with top speakers and fellow innovators, and explore the next wave of tech solutions at our exclusive startup showcase.",
  highlightsEyebrow: "Event Highlights",
  experienceTitle: "The Tech Fair Experience",
  experience:
    "Feel the energy of Africa's tech ecosystem. Watch the highlights from our speakers, workshops, panel sessions, and startup showcase.",
  edition: "TCA Tech Fair 2026",
  editionBody:
    "Every year, our graduates unveil their capstone projects to industry leaders, investors, and hiring companies. The tech fair features workshops, panel sessions, startup pitches, and the energy that defines a generation.",
  watchLabel: "Watch On Youtube",
  watchHref: "https://www.youtube.com/@ThecurveAfrica",
  partnersEyebrow: "Partnerships",
  partnersTitle: "Our Sponsors & Partners",
  partnersBody:
    "Backed by the world's most innovative brands and forward-thinking organizations empowering the next generation of African tech talent.",
  sponsorPrompt: "Interested in becoming a sponsor ?",
  sponsorCta: "Register as a sponsor",
  galleryTitle: "The Gallery",
};

export const galleryPage = {
  heroEyebrow: "Life At The Curve Africa",
  heroLead: "See the experience,",
  heroAccent: "Feel the impact.",
  heroBody:
    "From hands-on learning and collaborative projects to unforgettable milestones, explore the people, moments, and experiences shaping the next generation of African tech talent",
  heroPrimary: "Explore Gallery",
  heroSecondary: "Discover Our Learning Experience",
  spotlightEyebrow: "In The Spotlight",
  spotlightTitle: "Moments Worth Celebrating",
  spotlightBody:
    "Every milestone tells a story of growth, collaboration, and possibility. Take a closer look at the experiences bringing our learning community to life.",
  spotlightKicker: "Featured Milestone · TECH FAIR 2026",
  spotlightFeatureTitle: "Shaping Africa's\nDigital Future",
  spotlightFeatureBody:
    "A celebration of creativity, innovation, and the people building what comes next. Explore highlights from The Curve Africa's Tech Fair, where talent, ideas, and opportunities came together.",
  spotlightStats: [
    { value: "8", label: "Projects Shown" },
    { value: "1k", label: "Attendees" },
    { value: "$150k", label: "Seed Grants" },
  ] as const,
  spotlightCta: "Explore the Tech Fair",
  eyebrow: "Moments & Archives",
  title: "Explore Our Moments",
  body: "Great learning happens in the moments between milestones, too. From ideas taking shape in the hub to teams bringing projects to life across Africa.",
  filters: ["All Moments", "Life at TCA", "Classes & Workshops", "Student Projects / Hackathon", "Tech Fair & Events"] as const,
};

export type GalleryCategory = "Life at TCA" | "Classes & Workshops" | "Student Projects / Hackathon" | "Tech Fair & Events";

export type GalleryMoment = {
  src: string;
  alt: string;
  category: GalleryCategory;
  caption: string;
  detail: string;
  kind?: "image" | "video";
  poster?: string;
  cohort?: string;
};

export const galleryMoments: GalleryMoment[] = [
  {
    src: "/images/gallery/award-empowering.jpg",
    alt: "Two people holding a certificate in front of the Empowering communities banner",
    category: "Life at TCA",
    caption: "Outstanding Impact on Community Development Award",
    detail: "Honored by Ajegunle Business School for our impact on community development.",
  },
  {
    src: "/images/gallery/class-task-day.jpg",
    alt: "Learners at laptops during a product design task day",
    category: "Classes & Workshops",
    cohort: "Cohort 8",
    caption: "Cohort 8 – Product Design Task Day",
    detail: "A glimpse into a random day of learning, creating, and solving design challenges.",
  },
  {
    src: "/images/gallery/class-laptops.jpg",
    alt: "A class working on laptops beneath a Get Into Tech poster",
    category: "Classes & Workshops",
    cohort: "Cohort 8",
    caption: "Cohort 8 – Product Design Task Day",
    detail: "A glimpse into a random day of learning, creating, and solving design challenges.",
  },
  {
    src: "/images/gallery/graduation-sashes.jpg",
    alt: "Graduates in gold sashes outside after the ceremony",
    category: "Life at TCA",
    cohort: "Cohort 1",
    caption: "Cohort 1 Graduation Ceremony",
    detail: "Celebrating growth, achievements, and new beginnings.",
  },
  {
    src: "/images/gallery/retreat-2025.jpg",
    alt: "The Curve team in orange hoodies gathered on a couch for the 2025 retreat",
    category: "Life at TCA",
    caption: "2025 - Team End-of-Year Retreat",
    detail: "A moment to reflect on the year's achievements, strengthen team bonds, and prepare for greater success in the year ahead.",
  },
  {
    src: "/images/gallery/cohort-outdoor.jpg",
    alt: "A large cohort gathered outside the hub",
    category: "Life at TCA",
    caption: "The cohort, together",
    detail: "Learners gathered outside after a session at the hub.",
  },
  {
    src: "/images/gallery/class-mentor.jpg",
    alt: "A mentor leaning in with two learners at a table",
    category: "Classes & Workshops",
    caption: "A mentor in the room",
    detail: "Hands-on help while a team works through the day's challenge.",
  },
  {
    src: "/images/gallery/class-instructor.jpg",
    alt: "An instructor teaching in front of a whiteboard",
    category: "Classes & Workshops",
    caption: "Class in session",
    detail: "An instructor walking the room through the work.",
  },
  {
    src: "/images/gallery/alumni-picnic.jpg",
    alt: "Alumni posing under a picnic shelter",
    category: "Life at TCA",
    caption: "Alumni picnic",
    detail: "Graduates back together under The Curve Alumni shelter.",
  },
  {
    src: "/images/gallery/alumni-pavilion.jpg",
    alt: "Alumni seated together under a pavilion",
    category: "Life at TCA",
    caption: "An afternoon with alumni",
    detail: "The network, still in the same room after graduation.",
  },
  {
    src: "/images/gallery/community-group.jpg",
    alt: "A large community group photo outdoors",
    category: "Life at TCA",
    caption: "Community day",
    detail: "Students, alumni, and the team in one frame.",
  },
  {
    src: "/images/gallery/circle-selfie.jpg",
    alt: "A circle of learners looking down into the camera",
    category: "Life at TCA",
    caption: "Between milestones",
    detail: "A quiet moment from life at The Curve.",
  },
  {
    src: "/images/gallery/fair-stage.jpg",
    alt: "Speakers on stage under Shaping Africa's Digital Future",
    category: "Tech Fair & Events",
    caption: "Shaping Africa's Digital Future",
    detail: "Speakers on the Tech Fair stage.",
  },
  {
    src: "/images/gallery/fair-stage-group.jpg",
    alt: "The Tech Fair team lined up on stage",
    category: "Tech Fair & Events",
    caption: "On stage at the Tech Fair",
    detail: "The team and speakers after the session.",
  },
  {
    src: "/images/gallery/fair-panel.jpg",
    alt: "A panel discussion at the Tech Fair",
    category: "Tech Fair & Events",
    caption: "Panel session",
    detail: "A conversation with partners on the Tech Fair stage.",
  },
  {
    src: "/images/gallery/fair-fincra.jpg",
    alt: "Attendees working on laptops in front of the Fincra backdrop",
    category: "Tech Fair & Events",
    caption: "Building at the Tech Fair",
    detail: "Teams at the laptops during the fair.",
  },
  {
    src: "/images/gallery/fair-laptop.jpg",
    alt: "A participant working on a laptop at the Tech Fair",
    category: "Tech Fair & Events",
    caption: "At the laptop",
    detail: "A builder in the room at the Tech Fair.",
  },
  {
    src: "/images/gallery/fair-impact.jpg",
    alt: "A group in front of The Curve Africa Impact Stories board",
    category: "Tech Fair & Events",
    caption: "Impact Stories",
    detail: "Graduates and the team beside the Impact Stories board.",
  },
  {
    src: "/images/gallery/drive-ca43832b.jpg",
    alt: "Two teammates resting on a lounge sofa with snacks on the table",
    category: "Life at TCA",
    caption: "Lounge hangout",
    detail: "A quieter stretch of hub life between sessions.",
  },
  {
    src: "/images/gallery/drive-b18821ef.jpg",
    alt: "Learners in orange Curve hoodies walking toward the hub building",
    category: "Life at TCA",
    caption: "Walking in with the cohort",
    detail: "Orange Curve hoodies on the path into the hub.",
  },
  {
    src: "/images/gallery/drive-dlwb3431.jpg",
    alt: "An instructor teaching user-centered design beside a classroom screen",
    category: "Classes & Workshops",
    caption: "User-centered design lesson",
    detail: "A workshop walking the room through benefits of UCD.",
  },
  {
    src: "/images/gallery/drive-gvic3130.jpg",
    alt: "An instructor presenting user-centered design to learners at their desks",
    category: "Classes & Workshops",
    caption: "UCD in the classroom",
    detail: "Learners following a user-centered design session on screen.",
  },
  {
    src: "/images/gallery/drive-emyy4310.jpg",
    alt: "An instructor speaking to a class gathered around laptops",
    category: "Classes & Workshops",
    caption: "Lesson on screen",
    detail: "A class working through the day's material together.",
  },
  {
    src: "/images/gallery/drive-hfxy7658.jpg",
    alt: "Two learners presenting notes at the front of a classroom",
    category: "Classes & Workshops",
    caption: "Whiteboard critique",
    detail: "A pair sharing their work with the rest of the room.",
  },
  {
    src: "/images/gallery/drive-img-0305.jpg",
    alt: "An instructor leading a critique in front of a Thinks board",
    category: "Classes & Workshops",
    caption: "Critique in session",
    detail: "Feedback on the board while the class listens in.",
  },
  {
    src: "/images/gallery/drive-img-0714.jpg",
    alt: "A learner reviewing interface screens on a laptop and wall display",
    category: "Classes & Workshops",
    caption: "Screens on the table",
    detail: "Interface work reviewed side by side in the studio.",
  },
  {
    src: "/images/gallery/drive-img-0131.jpg",
    alt: "A student presenting a user persona slide to the room",
    category: "Student Projects / Hackathon",
    caption: "User persona presentation",
    detail: "A team walking through who they designed for.",
  },
  {
    src: "/images/gallery/drive-img-0132.jpg",
    alt: "A student presenting a user flow on the classroom screen",
    category: "Student Projects / Hackathon",
    caption: "User flow walkthrough",
    detail: "Primary user steps mapped out for the group.",
  },
  {
    src: "/images/gallery/drive-img-0133.jpg",
    alt: "A student presenting a product style guide on screen",
    category: "Student Projects / Hackathon",
    caption: "Style guide review",
    detail: "Color and type choices shown to the room.",
  },
  {
    src: "/images/gallery/drive-img-0130.jpg",
    alt: "A student presenting a project timeline slide",
    category: "Student Projects / Hackathon",
    caption: "Project timeline",
    detail: "Milestones laid out during a student presentation.",
  },
  {
    src: "/images/gallery/drive-img-0135.jpg",
    alt: "A student presenting website requirements beside a whiteboard",
    category: "Student Projects / Hackathon",
    caption: "Requirements walkthrough",
    detail: "A student presenting the product brief to the class.",
  },
  {
    src: "/images/gallery/drive-img-0136.jpg",
    alt: "A student presenting a CFHC user persona on the classroom screen",
    category: "Student Projects / Hackathon",
    caption: "CFHC user persona",
    detail: "A persona slide from the CFHC portfolio presentation.",
  },
  {
    src: "/images/gallery/drive-img-0138.jpg",
    alt: "A student team presenting phone mockups to classmates",
    category: "Student Projects / Hackathon",
    caption: "Team presentation",
    detail: "A group walking classmates through their product screens.",
  },
  {
    src: "/images/gallery/drive-img-0306.jpg",
    alt: "A student presenting a user journey map on the classroom screen",
    category: "Student Projects / Hackathon",
    caption: "User journey map",
    detail: "Stages, thoughts, and opportunities mapped for the room.",
  },
  {
    src: "/images/gallery/drive-img-0307.jpg",
    alt: "A student presenting survey pie charts to the class",
    category: "Student Projects / Hackathon",
    caption: "Research findings",
    detail: "Survey charts shared during a student presentation.",
  },
  {
    src: "/images/gallery/drive-img-0709.jpg",
    alt: "A student presenting the Learndo e-learning platform",
    category: "Student Projects / Hackathon",
    caption: "Learndo platform pitch",
    detail: "An e-learning project presented to the cohort.",
  },
  {
    src: "/images/gallery/drive-img-0711.jpg",
    alt: "A student presenting a backend development landing page",
    category: "Student Projects / Hackathon",
    caption: "Backend project demo",
    detail: "A learner presenting a backend development site.",
  },
  {
    src: "/images/gallery/drive-img-0224.jpg",
    alt: "An audience in yellow chairs photographing a session",
    category: "Tech Fair & Events",
    caption: "In the yellow chairs",
    detail: "Attendees capturing the session from the floor.",
  },
  {
    src: "/images/gallery/drive-img-0226.jpg",
    alt: "Attendees in yellow chairs raising phones during an event",
    category: "Tech Fair & Events",
    caption: "Phones up in the room",
    detail: "The audience following the session from yellow chairs.",
  },
  {
    src: "/images/gallery/drive-img-0263.jpg",
    alt: "A large outdoor group photo of attendees wearing event badges",
    category: "Tech Fair & Events",
    caption: "Outdoor group photo",
    detail: "Attendees gathered outside with badges after the event.",
  },
];

export const galleryColumns = [
  ["/images/gallery/class-mentor.jpg", "/images/gallery/class-laptops.jpg", "/images/gallery/alumni-pavilion.jpg", "/images/gallery/fair-laptop.jpg"],
  ["/images/gallery/fair-fincra.jpg", "/images/gallery/class-task-day.jpg", "/images/gallery/graduation-sashes.jpg", "/images/gallery/community-group.jpg"],
  ["/images/gallery/class-instructor.jpg", "/images/gallery/circle-selfie.jpg", "/images/gallery/fair-stage.jpg", "/images/gallery/alumni-picnic.jpg"],
  ["/images/gallery/award-empowering.jpg", "/images/gallery/fair-panel.jpg", "/images/gallery/cohort-outdoor.jpg", "/images/gallery/fair-stage-group.jpg"],
] as const;

export const blogCards = [
  {
    title: "Our Programmes",
    body: "Build practical skills, work on real projects, and prepare for high-impact opportunities across African tech ecosystems.",
    href: "/programs",
    action: "Explore Programmes",
    social: "YouTube",
    image: "/images/Overlay.png",
    imageAlt: "The Curve Africa cohort gathered outside the building",
    imagePosition: "object-center",
  },
  {
    title: "Student Stories",
    body: "Meet the people turning their learning journeys into meaningful careers, venture-backed startups, and patents.",
    href: "/community",
    action: "Meet Our Students",
    social: "X",
    image: "/images/gallery/class-instructor.jpg",
    imageAlt: "An instructor explaining a concept to students",
    imagePosition: "object-[center_18%]",
  },
  {
    title: "Tech Fair",
    body: "Discover the ideas, talent, and innovation driving our premier annual pan-African software showcase.",
    href: "/techfair",
    action: "Explore Tech Fair",
    social: "Instagram",
    image: "/images/gallery/fair-stage.jpg",
    imageAlt: "An interview on stage at the Tech Fair",
    imagePosition: "object-[center_8%]",
  },
  {
    title: "The Curve Africa Alumni",
    body: "A growing community of graduates connected by shared learning, collaboration, and a passion for creating impact in the tech industry and beyond.",
    href: "/community",
    action: "Meet Our Alumni",
    social: "LinkedIn",
    image: "/images/gallery/alumni-picnic.jpg",
    imageAlt: "Alumni at The Curve Alumni Picnic '25",
    imagePosition: "object-[center_28%]",
  },
];

export const applicationTracks = [
  {
    id: "physical",
    title: "Physical Classes",
    points: [
      "Daily in-person collaboration with your cohort",
      "Intensive 1-on-1 mentorship",
      "Networking events, hackathons, and career fairs",
    ],
  },
  {
    id: "virtual",
    title: "Virtual Classes",
    points: [
      "Live online classes",
      "Recorded sessions to watch at your own pace",
      "Same certificate and outcomes as the physical classes",
    ],
  },
] as const;

export const applicationOptions = {
  gender: ["Male", "Female"],
  age: ["15 - 20", "21 - 25", "26 - 30", "31 - 35", "36 - 40", "41 - 50"],
  education: ["BSC", "HND", "OND", "SSCE", "NTC / NBC"],
  referral: ["A friend", "An Alumni", "WhatsApp", "LinkedIn", "Facebook", "TikTok", "Youtube", "Others"],
  laptop: ["Yes", "No", "I have access to a laptop"],
} as const;

export const assessmentQuestions = [
  {
    id: "hours",
    prompt: "How many hours can you commit each week?",
    options: ["10–15 hours", "15–20 hours", "20+ hours"],
  },
  {
    id: "start",
    prompt: "When can you start?",
    options: ["This cohort", "The next cohort", "I need a later start"],
  },
  {
    id: "experience",
    prompt: "Have you built or designed anything before?",
    options: ["Yes, I have a project", "A little", "Not yet"],
  },
  {
    id: "goal",
    prompt: "What do you want from the next six months?",
    options: ["A first role in tech", "A stronger portfolio", "A switch into a new discipline"],
  },
] as const;
