import { type MouseEvent, type ReactNode, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
};

export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
}: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function ContactButton({ label = "Contact Me", href = "#contact" }: { label?: string; href?: string }) {
  return (
    <a
      href={href}
      className="contact-button inline-flex items-center gap-2 px-8 py-3 text-xs font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.03] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base"
    >
      {label}
    </a>
  );
}

export function GhostButton({
  label,
  href,
  icon = "arrow",
}: {
  label: string;
  href: string;
  icon?: "arrow" | "download";
}) {
  const Icon = icon === "download" ? Download : ArrowUpRight;
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10 sm:px-8 sm:py-3.5 sm:text-sm"
    >
      {label}
      <Icon className="size-4" aria-hidden="true" />
    </a>
  );
}

type MagnetProps = {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
};

export function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  const move = (event: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const near =
      event.clientX >= rect.left - padding &&
      event.clientX <= rect.right + padding &&
      event.clientY >= rect.top - padding &&
      event.clientY <= rect.bottom + padding;
    setActive(near);
    el.style.transform = near
      ? `translate3d(${(event.clientX - centerX) / strength}px, ${(event.clientY - centerY) / strength}px, 0)`
      : "translate3d(0,0,0)";
  };

  const reset = () => {
    setActive(false);
    if (ref.current) ref.current.style.transform = "translate3d(0,0,0)";
  };

  return (
    <div onMouseMove={move} onMouseLeave={reset} className="magnet-zone">
      <div
        ref={ref}
        style={{ transition: active ? activeTransition : inactiveTransition, willChange: "transform" }}
      >
        {children}
      </div>
    </div>
  );
}

function AnimatedCharacter({
  char,
  index,
  total,
  progress,
}: {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const opacity = useTransform(progress, [start, Math.min(1, start + 0.12)], [0.2, 1]);
  const rendered = char === " " ? "\u00A0" : char;
  return (
    <span className="relative inline-block">
      <span className="invisible">{rendered}</span>
      <motion.span className="absolute inset-0" style={{ opacity }}>
        {rendered}
      </motion.span>
    </span>
  );
}

export function AnimatedText({ children, className = "" }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.2"] });
  return (
    <p
      ref={ref}
      className={`max-w-[560px] text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-[#D7E2EA] ${className}`}
    >
      {Array.from(children).map((char, index) => (
        <AnimatedCharacter
          key={index}
          char={char}
          index={index}
          total={children.length}
          progress={scrollYProgress}
        />
      ))}
    </p>
  );
}
