import { type CSSProperties, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, MapPin, Phone, GraduationCap } from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.73.5.99 5.24.99 11.5c0 4.85 3.15 8.96 7.52 10.41.55.1.75-.24.75-.53v-1.9c-3.06.67-3.71-1.3-3.71-1.3-.5-1.28-1.23-1.62-1.23-1.62-1-.68.08-.67.08-.67 1.1.08 1.69 1.14 1.69 1.14.98 1.69 2.58 1.2 3.21.92.1-.72.39-1.2.7-1.48-2.44-.28-5-1.22-5-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.92 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.51 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.52.22 2.64.11 2.92.7.77 1.13 1.75 1.13 2.95 0 4.23-2.57 5.15-5.02 5.43.4.34.75 1.02.75 2.06v3.05c0 .29.2.64.76.53 4.36-1.46 7.5-5.56 7.5-10.41C23.01 5.24 18.27.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
import { AnimatedText, ContactButton, FadeIn, GhostButton } from "./components/ui";
import {
  declaration,
  education,
  marqueeSkills,
  personalDetails,
  profile,
  projects,
  skillGroups,
} from "./data";

const navLinks = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

function HeroSection() {
  return (
    <section className="relative flex h-screen min-h-[640px] flex-col overflow-x-clip">
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <video
          className="h-full w-full object-cover"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_171521_25968ba2-b594-4b32-aab7-f6b69398a6fa.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-[#0C0C0C]/70" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#0C0C0C]" />
      </div>

      <FadeIn y={-20} className="relative z-30 w-full max-w-7xl mx-auto">
        <nav
          className="flex justify-between px-6 pt-6 text-sm font-medium uppercase tracking-wider text-[#D7E2EA] md:px-12 md:pt-8 md:text-lg lg:text-[1.3rem]"
          aria-label="Main navigation"
        >
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} className="transition-opacity duration-200 hover:opacity-70">
              {label}
            </a>
          ))}
        </nav>
      </FadeIn>

      <div className="relative z-10 my-auto overflow-hidden px-4">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading w-full text-center text-[clamp(2.5rem,8.6vw,7.8rem)] font-black uppercase leading-none tracking-tight">
            Hi, i&apos;m {profile.firstName}
          </h1>
        </FadeIn>
      </div>

      <div className="relative z-20 mt-auto flex items-end justify-between gap-6 px-6 pb-7 sm:pb-8 md:px-12 md:pb-10 max-w-7xl mx-auto w-full">
        <FadeIn delay={0.35} y={20}>
          <p className="max-w-[160px] text-[clamp(0.75rem,1.4vw,1.5rem)] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]">
            {profile.tagline}
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}

function SkillChip({ label }: { label: string }) {
  return (
    <span className="flex h-[70px] shrink-0 items-center gap-4 rounded-2xl border border-[#D7E2EA]/15 bg-[#141414] px-8 text-[clamp(1rem,2vw,1.6rem)] font-medium uppercase tracking-wide text-[#D7E2EA] md:h-[92px]">
      <span className="size-2 rounded-full bg-[#B600A8]" aria-hidden="true" />
      {label}
    </span>
  );
}

function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const firstRef = useRef<HTMLDivElement>(null);
  const secondRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!sectionRef.current) return;
        const sectionTop = sectionRef.current.getBoundingClientRect().top + window.scrollY;
        const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
        if (firstRef.current) firstRef.current.style.transform = `translate3d(${offset - 200}px,0,0)`;
        if (secondRef.current) secondRef.current.style.transform = `translate3d(${-1 * (offset - 200)}px,0,0)`;
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const rowOne = marqueeSkills.slice(0, 12);
  const rowTwo = marqueeSkills.slice(12);

  const row = (items: string[], ref: React.RefObject<HTMLDivElement | null>, key: string) => (
    <div className="relative left-1/2 w-max -translate-x-1/2">
      <div ref={ref} className="flex gap-3" style={{ willChange: "transform" }}>
        {[...items, ...items, ...items].map((label, index) => (
          <SkillChip key={`${key}-${index}-${label}`} label={label} />
        ))}
      </div>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40"
      aria-label="Technology stack"
    >
      <div className="flex flex-col gap-3">
        {row(rowOne, firstRef, "a")}
        {row(rowTwo, secondRef, "b")}
      </div>
    </section>
  );
}

const aboutDecor = [
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png",
    alt: "3D moon decoration",
    className: "top-[4%] left-[1%] w-[100px] sm:left-[2%] sm:w-[150px] md:left-[4%] md:w-[200px]",
    delay: 0.1,
    x: -80,
  },
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png",
    alt: "Abstract 3D object decoration",
    className: "bottom-[8%] left-[3%] w-[90px] sm:left-[6%] sm:w-[130px] md:left-[10%] md:w-[175px]",
    delay: 0.25,
    x: -80,
  },
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png",
    alt: "3D brick decoration",
    className: "top-[4%] right-[1%] w-[100px] sm:right-[2%] sm:w-[150px] md:right-[4%] md:w-[200px]",
    delay: 0.15,
    x: 80,
  },
  {
    src: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png",
    alt: "3D shapes decoration",
    className: "bottom-[8%] right-[3%] w-[110px] sm:right-[6%] sm:w-[160px] md:right-[10%] md:w-[210px]",
    delay: 0.3,
    x: 80,
  },
];

function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-20 sm:px-8 md:px-10"
    >
      {aboutDecor.map((item) => (
        <FadeIn
          key={item.src}
          delay={item.delay}
          x={item.x}
          y={0}
          duration={0.9}
          className={`pointer-events-none absolute ${item.className}`}
        >
          <img src={item.src} alt={item.alt} loading="lazy" className="w-full" />
        </FadeIn>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn y={40}>
          <h2 className="hero-heading text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight">
            About me
          </h2>
        </FadeIn>
        <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
          <div className="flex flex-col items-center gap-6">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#B600A8]">
              Career Objective
            </p>
            <AnimatedText>{profile.objective}</AnimatedText>
            <p className="max-w-[520px] text-center text-sm font-light uppercase tracking-wide text-[#D7E2EA]/60">
              B.Sc. Computer Science graduate (2025) · {profile.location}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <ContactButton label="Hire Me" />
            <GhostButton label="GitHub" href={profile.github} />
            <GhostButton label="LinkedIn" href={profile.linkedin} />
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t border-[#D7E2EA]/15 bg-[#111111] px-5 py-20 text-[#D7E2EA] sm:px-8 sm:py-24 md:px-10 md:py-32"
    >
      <h2 className="hero-heading mb-16 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28">
        Skills
      </h2>
      <div className="mx-auto max-w-5xl border-t border-[rgba(215,226,234,0.15)]">
        {skillGroups.map((group, index) => (
          <FadeIn key={group.name} delay={index * 0.1}>
            <article className="grid grid-cols-[minmax(80px,0.35fr)_1fr] items-center gap-5 border-b border-[rgba(215,226,234,0.15)] py-8 sm:grid-cols-[minmax(140px,0.4fr)_1fr] sm:gap-8 sm:py-10 md:py-12">
              <span className="text-[clamp(3rem,10vw,140px)] font-black leading-none text-[#D7E2EA]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-[clamp(1rem,2.2vw,2.1rem)] font-medium uppercase">{group.name}</h3>
                  {group.note && (
                    <span className="rounded-full border border-[rgba(215,226,234,0.3)] px-3 py-1 text-[0.65rem] font-medium uppercase tracking-widest opacity-70">
                      {group.note}
                    </span>
                  )}
                </div>
                <p className="mt-3 max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] font-light leading-relaxed opacity-60">
                  {group.items}
                </p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  total,
}: {
  project: (typeof projects)[number];
  index: number;
  total: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0.45, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="min-h-[620px] pb-10 lg:h-[92vh]"
      style={{ "--card-offset": `${index * 28}px` } as CSSProperties}
    >
      <motion.article
        style={{ scale }}
        className="project-card sticky overflow-hidden rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 text-[#D7E2EA] sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        <header className="grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-2 pb-5 sm:grid-cols-[auto_1fr_auto] md:gap-x-8">
          <span className="row-span-2 text-[clamp(3rem,8vw,110px)] font-black leading-none">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="self-end text-xs font-light uppercase tracking-[0.2em] opacity-60 sm:text-sm">
            {project.category}
          </span>
          <div className="row-span-2 hidden sm:block">
            <GhostButton label="View Code" href={profile.github} />
          </div>
          <h3 className="self-start text-[clamp(1.1rem,2.8vw,2.5rem)] font-medium uppercase leading-tight">
            {project.name}
          </h3>
        </header>

        <div className="grid gap-4 lg:grid-cols-[40fr_60fr]">
          <div className="flex flex-col gap-3">
            <img
              src={project.images[0]}
              alt={`${project.name} code view`}
              loading="lazy"
              className="h-[clamp(130px,16vw,230px)] w-full rounded-[28px] object-cover sm:rounded-[40px] md:rounded-[50px]"
            />
            <img
              src={project.images[1]}
              alt={`${project.name} responsive view`}
              loading="lazy"
              className="h-[clamp(150px,20vw,300px)] w-full rounded-[28px] object-cover sm:rounded-[40px] md:rounded-[50px]"
            />
          </div>
          <div className="flex flex-col gap-4">
            <img
              src={project.images[2]}
              alt={`${project.name} dashboard`}
              loading="lazy"
              className="h-[220px] w-full rounded-[28px] object-cover sm:rounded-[40px] md:h-[280px] md:rounded-[50px]"
            />
            <p className="text-xs font-light uppercase tracking-widest text-[#D7E2EA]/60 sm:text-sm">
              {project.stack}
            </p>
            <ul className="flex flex-col gap-2">
              {project.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm font-light leading-relaxed text-[#D7E2EA]/85 md:text-base">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#B600A8]" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="sm:hidden">
              <GhostButton label="View Code" href={profile.github} />
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 border-t border-[#D7E2EA]/15 bg-[#0C0C0C] px-5 pb-10 pt-20 sm:px-8 sm:pt-24 md:px-10 md:pt-32"
    >
      <h2 className="hero-heading mb-16 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28">
        Project
      </h2>
      <div className="mx-auto max-w-[1500px]">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} total={projects.length} />
        ))}
      </div>
    </section>
  );
}

function EducationSection() {
  return (
    <section className="bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10 md:py-28">
      <h2 className="hero-heading mb-14 text-center text-[clamp(2.5rem,10vw,130px)] font-black uppercase leading-none tracking-tight md:mb-20">
        Education
      </h2>
      <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
        {education.map((item, index) => (
          <FadeIn key={item.degree} delay={index * 0.1}>
            <article className="flex h-full flex-col gap-4 rounded-[32px] border border-[#D7E2EA]/20 bg-[#141414] p-6 md:p-8">
              <div className="flex items-center justify-between">
                <GraduationCap className="size-6 text-[#B600A8]" aria-hidden="true" />
                <span className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/50">
                  {item.year}
                </span>
              </div>
              <h3 className="text-lg font-medium uppercase leading-tight text-[#D7E2EA] md:text-xl">
                {item.degree}
              </h3>
              <p className="text-sm font-light leading-relaxed text-[#D7E2EA]/60">{item.place}</p>
              <p className="mt-auto text-3xl font-black text-[#D7E2EA]">{item.score}</p>
            </article>
          </FadeIn>
        ))}
      </div>

      <div className="mx-auto mt-16 grid max-w-5xl gap-4 sm:grid-cols-2 md:mt-20 md:grid-cols-3">
        {personalDetails.map(([label, value], index) => (
          <FadeIn key={label} delay={index * 0.05}>
            <div className="rounded-2xl border border-[#D7E2EA]/15 p-5">
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.25em] text-[#B600A8]">{label}</p>
              <p className="mt-2 text-sm font-light text-[#D7E2EA] md:text-base">{value}</p>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn>
        <p className="mx-auto mt-12 max-w-3xl text-center text-xs font-light leading-relaxed text-[#D7E2EA]/45 md:text-sm">
          {declaration}
        </p>
      </FadeIn>
    </section>
  );
}

function ContactSection() {
  const contacts = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: profile.phone, href: `tel:+91${profile.phone}` },
    { icon: GithubIcon, label: "Adityagorde124", href: profile.github },
    { icon: LinkedinIcon, label: "aditya-gorde", href: profile.linkedin },
  ];

  return (
    <footer
      id="contact"
      className="flex flex-col items-center justify-center gap-10 bg-[#0C0C0C] px-5 pb-16 pt-10 text-center sm:px-8 md:px-10 md:pb-24"
    >
      <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#D7E2EA]/60">
        Open to opportunities
      </p>
      <h2 className="hero-heading text-[clamp(3rem,10vw,130px)] font-black uppercase leading-none">
        Let&apos;s build
      </h2>
      <ContactButton label="Email Me" href={`mailto:${profile.email}`} />

      <div className="flex flex-wrap items-center justify-center gap-3">
        {contacts.map(({ icon: Icon, label, href }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/25 px-5 py-2.5 text-xs font-light text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10 sm:text-sm"
          >
            <Icon className="size-4 text-[#B600A8]" aria-hidden="true" />
            {label}
          </a>
        ))}
      </div>

      <p className="inline-flex items-center gap-2 text-xs font-light uppercase tracking-widest text-[#D7E2EA]/40">
        <MapPin className="size-4" aria-hidden="true" />
        {profile.location}
      </p>
      <p className="text-xs font-light text-[#D7E2EA]/30">
        © {new Date().getFullYear()} {profile.fullName} · {profile.role}
      </p>
    </footer>
  );
}

export default function App() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#0C0C0C]">
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
    </main>
  );
}
