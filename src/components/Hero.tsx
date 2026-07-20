import { motion } from "motion/react";
import { FileText, Send, Briefcase } from "lucide-react";
import { about } from "../Data/about";
import { resumeLink } from "../Data/urls";
interface HeroProps {
  onNavigate: (sectionId: string) => void;
  //onResumeClick: () => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[85vh] items-center overflow-hidden px-6 py-12"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-system-blue/5 blur-3xl -z-10" />
      <div className="absolute bottom-10 right-20 h-72 w-72 rounded-full bg-brand-red/5 blur-3xl -z-10" />

      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-container-low px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-system-blue">
            <span className="h-2 w-2 rounded-full bg-system-blue animate-pulse" />
            Full Stack Developer
          </span>

          {/* Heading */}
          <h1 className="mt-8 text-5xl font-bold leading-tight tracking-tight text-primary sm:text-6xl md:text-7xl">
            Sourjyendu Kumar Barik
          </h1>

          {/* Description */}
          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-secondary/90 md:text-lg">
            {about}
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-brand-red-hover active:scale-95"
            >
              <FileText size={16} />
              Resume
            </a>

            <button
              onClick={() => onNavigate("contact")}
              className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white transition hover:opacity-90 active:scale-95"
            >
              <Send size={16} />
              Contact
            </button>

            <button
              onClick={() => onNavigate("work")}
              className="flex items-center gap-2 rounded-lg border border-border-subtle bg-white px-6 py-3.5 text-sm font-semibold text-primary shadow-sm transition hover:bg-surface-container-low active:scale-95"
            >
              <Briefcase size={16} />
              Projects
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
