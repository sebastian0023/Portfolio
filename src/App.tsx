import { useEffect, useState, type ReactNode } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Award,
  BriefcaseBusiness,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  ServerCog,
  Sparkles,
  X,
  Zap,
} from 'lucide-react'

const navItems = [
  'Home',
  'About',
  'Skills',
  'Experience',
  'Projects',
  'Certifications',
  'Contact',
]

const skills = [
  { title: 'Languages', icon: Code2, items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'C'] },
  { title: 'Frontend', icon: Layers3, items: ['Angular', 'Next.js', 'React', 'Node.js', 'Express', 'Vite', 'Tailwind CSS', 'RxJS', 'NgRx'] },
  { title: 'AWS Cloud', icon: Cloud, items: ['Lambda', 'Cognito', 'DynamoDB', 'S3', 'CloudFront', 'SQS', 'Bedrock', 'API Gateway', 'Terraform'] },
  { title: 'Databases', icon: Database, items: ['DynamoDB', 'MongoDB', 'Cassandra', 'Dgraph', 'Oracle DB'] },
  { title: 'Big Data', icon: Zap, items: ['Apache Kafka', 'PySpark Structured Streaming', 'Spark SQL', 'Boto3'] },
  { title: 'DevOps', icon: ServerCog, items: ['GitHub Actions', 'Docker', 'Git', 'Linux', 'Axiom'] },
]

const projects = [
  {
    number: '01',
    title: 'Lift',
    label: 'Serverless Gym Tracker PWA',
    description: 'Serverless gym tracker with API responses under 200 ms using SQS queues, DLQ fault tolerance, Terraform infrastructure, and Amazon Bedrock for AI-powered workout generation.',
    tech: ['AWS', 'React', 'TypeScript', 'Vite', 'Tailwind', 'SQS', 'Terraform', 'Bedrock'],
    color: 'from-[#e5eddf] to-[#f5f1e8]',
    repository: 'https://github.com/sebastian0023/void',
  },
  {
    number: '02',
    title: 'FriendsFinder',
    label: 'Serverless Social Platform',
    description: 'Fully event-driven AWS backend with automatic scaling, zero idle infrastructure cost, and static frontend delivery through CloudFront and S3.',
    tech: ['AWS Lambda', 'Cognito', 'DynamoDB', 'S3', 'CloudFront'],
    color: 'from-[#dfecef] to-[#f5f1e8]',
    repository: 'https://github.com/sebastian0023/FriendsFinders',
  },
  {
    number: '03',
    title: 'Artist Marketplace',
    label: 'Paintings Sales Platform',
    description: 'Marketplace platform with CI/CD auto-deployments, Cloudflare Workers backend, D1 database, and structured log observability using Axiom.',
    tech: ['Cloudflare Pages', 'Workers', 'D1', 'GitHub Actions', 'Axiom'],
    color: 'from-[#f0e3db] to-[#f5f1e8]',
    repository: 'https://github.com/programamos-tech/casa-artesanal',
  },
  {
    number: '04',
    title: 'Generador de Diagramas',
    label: 'Cloud Architecture Diagram Tool',
    description: 'Full-stack diagram editor that generates Mermaid architecture diagrams, persists projects in PostgreSQL, and provisions its AWS deployment with Terraform.',
    tech: ['Angular', 'Express', 'Prisma', 'PostgreSQL', 'Docker', 'AWS', 'Terraform'],
    color: 'from-[#e8e3ef] to-[#f5f1e8]',
    repository: 'https://github.com/sebastian0023/Generador_Diagramas',
  },
  {
    number: '05',
    title: 'Proyecto BNR',
    label: 'Polyglot Database Platform',
    description: 'Python application that coordinates MongoDB, Cassandra, and Dgraph to load, query, and synchronize user data across document, wide-column, and graph databases.',
    tech: ['Python', 'MongoDB', 'Cassandra', 'Dgraph', 'Docker'],
    color: 'from-[#e8eadb] to-[#f5f1e8]',
    repository: 'https://github.com/sebastian0023/Proyecto-BNR',
  },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'border-b border-ink/8 bg-paper/90 text-ink shadow-[0_8px_30px_rgba(24,51,43,.05)] backdrop-blur-xl' : 'bg-transparent text-white'}`}>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#home" className="font-display text-sm font-semibold tracking-[0.18em]">
          DS<span className="text-mint">.</span>MM
        </a>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className={`text-xs font-medium tracking-wide transition-colors ${scrolled ? 'text-ink/60 hover:text-ink' : 'text-white/65 hover:text-white'}`}>
              {item}
            </a>
          ))}
        </nav>
        <a href="mailto:ds00macias@gmail.com" className={`hidden items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition sm:flex ${scrolled ? 'border-ink/12 bg-white/60 text-ink hover:bg-white' : 'border-white/20 bg-white/5 text-white hover:bg-white/12'}`}>
          Let's talk <ArrowRight size={13} />
        </a>
        <button className={`rounded-full border p-2 md:hidden ${scrolled ? 'border-ink/10 text-ink' : 'border-white/10 text-white'}`} onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
      <nav className={`overflow-hidden border-b border-ink/8 bg-paper/96 px-5 text-ink backdrop-blur-xl transition-all duration-300 md:hidden ${open ? 'max-h-96 py-5' : 'max-h-0 py-0'}`}>
        {navItems.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)} className="block border-b border-ink/6 py-3 text-sm text-ink/70 last:border-0">
            {item}
          </a>
        ))}
      </nav>
    </header>
  )
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description?: string }) {
  return (
    <div className="mb-12 max-w-2xl lg:mb-16">
      <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-mint">
        <span className="h-px w-8 bg-mint/60" />
        {eyebrow}
      </div>
      <h2 className="text-balance font-display text-3xl font-semibold leading-[1.1] tracking-[-0.04em] text-ink sm:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-5 max-w-xl text-sm leading-7 text-mist/70 sm:text-base">{description}</p>}
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-end overflow-hidden">
      <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover z-0">
        <source src="https://res.cloudinary.com/dfonotyfb/video/upload/v1775585556/dds3_1_rqhg7x.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 z-1 bg-[#15241f]/44" />
      <div className="absolute inset-0 z-1 bg-[linear-gradient(to_bottom,rgba(12,25,21,.34)_0%,transparent_38%,rgba(12,25,21,.72)_100%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-5 pb-16 pt-36 lg:grid-cols-[1fr_auto] lg:items-end lg:px-8 lg:pb-20">
        <div>
          <div className="animate-fade-up mb-7 inline-flex items-center gap-2 rounded-full border border-white/12 bg-black/20 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.17em] text-white/70 backdrop-blur-md">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b7d8b3] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#b7d8b3]" />
            </span>
            Available for internships
          </div>
          <p className="animate-fade-up delay-1 mb-4 text-sm font-medium tracking-[0.14em] text-[#d8ead6]">FULL-STACK &amp; CLOUD ENGINEER</p>
          <h1 className="animate-fade-up delay-2 max-w-5xl text-balance font-display text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.07em] text-white">
            Daniel Sebastian<br className="hidden sm:block" /> Macias Macias<span className="text-[#d8ead6]">.</span>
          </h1>
          <p className="animate-fade-up delay-3 mt-7 max-w-2xl text-balance text-sm leading-7 text-white/64 sm:text-base">
            Computer Science student at ITESO with hands-on experience building serverless AWS systems, reactive Angular frontends, and real-time data pipelines.
          </p>
          <div className="animate-fade-up delay-3 mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="group flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink transition duration-300 hover:bg-[#e7f0df]">
              View Projects <ArrowDown size={15} className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a href="#contact" className="flex items-center gap-2 rounded-full border border-white/16 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition duration-300 hover:border-white/35 hover:bg-white/10">
              Contact Me <ArrowRight size={15} />
            </a>
          </div>
        </div>
        <div className="hidden items-center gap-3 pb-1 text-[10px] font-medium uppercase tracking-[0.2em] text-white/42 lg:flex">
          <div className="relative h-12 w-px overflow-hidden bg-white/15">
            <span className="animate-scroll absolute inset-x-0 h-5 bg-white/70" />
          </div>
          Scroll to explore
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="relative overflow-hidden px-5 py-24 sm:py-32 lg:px-8">
      <div className="grid-fade absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading eyebrow="01 / About" title={<>Building products that stay <span className="text-mint">fast, useful, and resilient.</span></>} />
        <div className="grid gap-4 lg:grid-cols-[1.35fr_.65fr]">
          <div className="glass rounded-3xl p-7 sm:p-10">
            <Sparkles className="mb-12 text-mint" size={24} />
            <p className="max-w-3xl text-balance font-display text-xl leading-relaxed tracking-[-0.025em] text-ink sm:text-3xl">
              I bridge product-minded frontend engineering with serverless cloud architecture, turning complex technical requirements into clear, dependable experiences.
            </p>
            <p className="mt-7 max-w-2xl text-sm leading-7 text-mist/65 sm:text-base">
              I am seeking a software engineering internship where I can contribute from day one, learn alongside an ambitious team, and help ship systems that make a measurable difference.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="glass flex min-h-44 flex-col justify-between rounded-3xl p-6 transition duration-500 hover:-translate-y-1 hover:border-mint/25 hover:shadow-[0_20px_45px_rgba(50,62,53,.1)]">
              <MapPin className="text-mint" size={21} />
              <div>
                <p className="mb-1 text-xs uppercase tracking-[0.2em] text-mist/45">Based in</p>
                <p className="font-display text-xl text-ink">Tlajomulco de Zúñiga, Jalisco</p>
              </div>
            </div>
            <div className="glass flex min-h-44 flex-col justify-between rounded-3xl p-6 transition duration-500 hover:-translate-y-1 hover:border-cyan/25 hover:shadow-[0_20px_45px_rgba(50,62,53,.1)]">
              <GraduationCap className="text-cyan" size={22} />
              <div>
                <p className="mb-1 text-xs uppercase tracking-[0.2em] text-mist/45">Current focus</p>
                <p className="font-display text-xl text-ink">Cloud-native engineering</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="border-y border-ink/6 bg-[#eee9dd] px-5 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="02 / Technical skills" title={<>A practical toolkit for <span className="text-mint">modern systems.</span></>} description="From the interface to infrastructure, I work across the stack with tools chosen for speed, reliability, and scale." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map(({ title, icon: Icon, items }) => (
            <article key={title} className="glass group rounded-3xl p-6 transition duration-500 hover:-translate-y-1 hover:border-mint/25 hover:shadow-[0_20px_45px_rgba(50,62,53,.1)]">
              <div className="mb-8 flex items-center justify-between">
                <div className="rounded-2xl border border-mint/12 bg-mint/8 p-3 text-mint transition duration-500 group-hover:bg-mint group-hover:text-white">
                  <Icon size={20} />
                </div>
                <span className="text-xs text-ink/25">{String(items.length).padStart(2, '0')}</span>
              </div>
              <h3 className="mb-5 font-display text-lg font-semibold text-ink">{title}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => <span key={item} className="rounded-full border border-ink/8 bg-paper/70 px-3 py-1.5 text-xs text-ink/55 transition group-hover:text-ink/75">{item}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  const points = [
    'Built a scalable Angular admin platform supporting 7 business workflows with reusable CRUD components and NgRx state management.',
    'Integrated secure REST APIs and Excel automation for internal teams.',
    'Applied RxJS operators and async pipes to improve real-time data handling and reduce redundant re-renders.',
  ]
  return (
    <section id="experience" className="px-5 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="03 / Experience" title={<>Experience shaped by <span className="text-mint">shipping real work.</span></>} />
        <article className="glass relative overflow-hidden rounded-3xl p-7 sm:p-10 lg:p-12">
          <div className="relative grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
            <div className="flex flex-col justify-between border-b border-ink/8 pb-8 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10">
              <div>
                <div className="mb-7 inline-flex rounded-2xl border border-mint/15 bg-mint/8 p-3 text-mint"><BriefcaseBusiness size={22} /></div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-mint">Jan 2026 - Present</p>
                <h3 className="font-display text-3xl font-semibold tracking-[-0.04em] text-ink">Frontend Developer Intern</h3>
                <p className="mt-2 text-mist/55">CORAE</p>
              </div>
              <span className="mt-10 inline-flex w-fit items-center gap-2 rounded-full border border-ink/8 bg-mint/6 px-3 py-1.5 text-xs text-ink/55">
                <span className="h-1.5 w-1.5 rounded-full bg-mint" /> Current role
              </span>
            </div>
            <div>
              <p className="mb-8 text-xs font-medium uppercase tracking-[0.2em] text-ink/35">Selected impact</p>
              <div className="space-y-4">
                {points.map((point, index) => (
                  <div key={point} className="group flex gap-4 rounded-2xl border border-transparent p-4 transition hover:border-ink/8 hover:bg-mint/[0.035]">
                    <span className="mt-0.5 font-display text-xs text-mint/70">0{index + 1}</span>
                    <p className="text-sm leading-7 text-ink/68 sm:text-base">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden border-y border-ink/6 bg-[#eee9dd] px-5 py-24 sm:py-32 lg:px-8">
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading eyebrow="04 / Selected projects" title={<>Ideas engineered into <span className="text-mint">working systems.</span></>} description="A selection of cloud-first products built around real performance, reliability, and delivery constraints." />
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title} className={`group relative flex min-h-[28rem] flex-col overflow-hidden rounded-3xl border border-ink/10 bg-gradient-to-br ${project.color} p-7 shadow-[0_14px_35px_rgba(50,62,53,.06)] transition duration-500 hover:-translate-y-2 hover:border-ink/18 hover:shadow-[0_22px_50px_rgba(50,62,53,.12)]`}>
              <div className="mb-12 flex items-center justify-between">
                <span className="font-display text-xs tracking-[0.2em] text-ink/36">{project.number} / PROJECT</span>
                <a
                  href={project.repository}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title} repository on GitHub`}
                  className="rounded-full border border-ink/10 bg-white/30 p-2.5 text-ink/40 transition duration-300 hover:border-mint/25 hover:bg-mint hover:text-white"
                >
                  <Github size={16} />
                </a>
              </div>
              <div>
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-mint">{project.label}</p>
                <h3 className="font-display text-3xl font-semibold tracking-[-0.045em] text-ink">{project.title}</h3>
                <p className="mt-5 text-sm leading-7 text-ink/58">{project.description}</p>
              </div>
              <div className="mt-auto pt-9">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => <span key={tech} className="rounded-full border border-ink/9 bg-white/38 px-2.5 py-1.5 text-[10px] text-ink/55">{tech}</span>)}
                </div>
                <a
                  href={project.repository}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink/48 transition-colors hover:text-mint"
                >
                  View repository <ExternalLink size={13} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function EducationCertifications() {
  return (
    <section id="certifications" className="px-5 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="05 / Education & certifications" title={<>Strong foundations, <span className="text-mint">always evolving.</span></>} />
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="glass flex min-h-80 flex-col justify-between rounded-3xl p-7 sm:p-9">
            <div className="flex items-center justify-between">
              <div className="rounded-2xl border border-cyan/15 bg-cyan/8 p-3 text-cyan"><GraduationCap size={23} /></div>
              <span className="text-xs uppercase tracking-[0.18em] text-ink/30">Education</span>
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-cyan">Aug 2022 - Expected 2027</p>
              <h3 className="font-display text-3xl font-semibold tracking-[-0.04em] text-ink">B.S. in Computer Science</h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-ink/48">ITESO - Instituto Tecnológico de Estudios Superiores de Occidente</p>
            </div>
          </article>
          <div className="grid gap-4">
            {[
              ['AWS Academy Cloud Foundations', 'Amazon Web Services', '2026'],
              ['Oracle Java Foundations', 'Oracle', '2026'],
            ].map(([title, issuer, year]) => (
              <article key={title} className="glass group flex items-center gap-5 rounded-3xl p-6 transition duration-500 hover:-translate-y-1 hover:border-mint/25">
                <div className="rounded-2xl border border-mint/12 bg-mint/7 p-3 text-mint"><Award size={21} /></div>
                <div className="min-w-0 flex-1">
                  <p className="mb-1 font-display text-lg font-semibold text-ink">{title}</p>
                  <p className="text-xs text-ink/40">{issuer} · {year}</p>
                </div>
                <CheckCircle2 size={17} className="shrink-0 text-mint/45 transition group-hover:text-mint" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const contactItems = [
    { label: 'Email', value: 'ds00macias@gmail.com', href: 'mailto:ds00macias@gmail.com', icon: Mail },
    { label: 'Phone', value: '332 789 5726', href: 'tel:+523327895726', icon: Phone },
    { label: 'GitHub', value: 'github.com/sebastian0023', href: 'https://github.com/sebastian0023', icon: Github },
  ]
  return (
    <section id="contact" className="px-5 pb-8 pt-16 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink px-6 py-16 shadow-[0_22px_60px_rgba(24,51,43,.16)] sm:px-12 sm:py-20 lg:px-16">
        <div className="relative grid gap-14 lg:grid-cols-[1fr_.8fr] lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#b9d3bd]">
              <MessageSquare size={15} /> 06 / Contact
            </div>
            <h2 className="text-balance font-display text-4xl font-semibold leading-[1.03] tracking-[-0.055em] text-white sm:text-6xl">
              Let's build something <span className="text-[#b9d3bd]">worth using.</span>
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-white/52">Have an internship opportunity, an ambitious project, or a technical challenge? I would be glad to hear about it.</p>
            <a href="mailto:ds00macias@gmail.com" className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#f3eee2] px-5 py-3 text-sm font-semibold text-ink transition hover:bg-white">
              Start a conversation <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <div className="space-y-2">
            {contactItems.map(({ label, value, href, icon: Icon }) => (
              <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/8 bg-black/10 p-4 transition hover:border-white/16 hover:bg-white/5">
                <Icon size={17} className="text-[#b9d3bd]" />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-white/28">{label}</p>
                  <p className="truncate text-sm text-white/65">{value}</p>
                </div>
                <ExternalLink size={14} className="text-white/20 transition group-hover:text-[#b9d3bd]" />
              </a>
            ))}
            <span className="group flex cursor-not-allowed items-center gap-4 rounded-2xl border border-white/8 bg-black/10 p-4 opacity-75">
              <Linkedin size={17} className="text-[#b9d3bd]" />
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-white/28">LinkedIn</span>
                <span className="block text-sm text-white/65">Profile link coming soon</span>
              </span>
            </span>
          </div>
        </div>
      </div>
      <footer className="mx-auto flex max-w-7xl flex-col gap-2 px-1 py-8 text-xs text-ink/35 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Daniel Sebastian Macias Macias</p>
        <p>Designed &amp; engineered with intention.</p>
      </footer>
    </section>
  )
}

export default function App() {
  return (
    <main className="overflow-hidden bg-paper">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <EducationCertifications />
      <Contact />
    </main>
  )
}
