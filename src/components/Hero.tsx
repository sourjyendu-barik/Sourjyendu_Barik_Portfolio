import { motion } from "motion/react";
import { FileText, Send, Briefcase } from "lucide-react";
import { about } from "../Data/about";
interface HeroProps {
  onNavigate: (sectionId: string) => void;
  onResumeClick: () => void;
}

export default function Hero({ onNavigate, onResumeClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="min-h-[85vh] flex flex-col justify-center relative px-6 py-10 overflow-hidden"
    >
      {/* Decorative gradient background elements for visual depth */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-system-blue/5 rounded-full filter blur-3xl -z-10 animate-pulse duration-10000" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-brand-red/5 rounded-full filter blur-3xl -z-10 animate-pulse duration-8000" />
      <div className="max-w-[1200px] mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl space-y-6"
        >
          {/* Main Title */}
          <h1 className="font-sans text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-primary leading-[1.05]">
            Sourjyendu <br />
            Kumar Barik
          </h1>

          <span className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-low border border-border-subtle rounded-full text-system-blue font-mono text-xs uppercase tracking-widest font-semibold">
            <span className="w-1.5 h-1.5 bg-system-blue rounded-full animate-ping" />
            Full Stack Developer
          </span>
          {/* Role Subtitle */}
          {/* <h2 className="font-sans text-2xl md:text-3xl text-secondary font-medium tracking-tight">
            Full Stack Dev
          </h2> */}

          {/* Description */}
          <p className="font-sans text-base md:text-lg text-secondary/90 leading-relaxed max-w-2xl">
            {about}
          </p>

          {/* Dynamic Buttons - Brand Red styled directly from screenshots */}
          <div className="pt-6 flex flex-wrap gap-4">
            <button
              id="hero-resume-btn"
              onClick={onResumeClick}
              className="flex items-center gap-2 px-6 py-3.5 bg-brand-red text-white font-sans text-sm font-semibold rounded-lg shadow-md hover:bg-brand-red-hover active:scale-[0.98] transition-all cursor-pointer"
            >
              <FileText size={16} />
              Resume
            </button>
            <button
              id="hero-contact-btn"
              onClick={() => onNavigate("contact")}
              className="flex items-center gap-2 px-6 py-3.5 bg-primary text-white font-sans text-sm font-semibold rounded-lg hover:bg-opacity-85 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Send size={16} />
              Contact
            </button>
            <button
              id="hero-projects-btn"
              onClick={() => onNavigate("work")}
              className="flex items-center gap-2 px-6 py-3.5 bg-white text-primary border border-border-subtle font-sans text-sm font-semibold rounded-lg shadow-sm hover:bg-surface-container-low active:scale-[0.98] transition-all cursor-pointer"
            >
              <Briefcase size={16} />
              Projects
            </button>
          </div>
        </motion.div>
        {/* Right Side - Photo */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="hidden lg:flex justify-center"
        >
          <motion.img
            src="https://placehold.co/600x400"
            alt="Profile placeholder"
            className="w-[380px] h-[480px] object-cover rounded-3xl shadow-xl"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
        {/* Floating scroll indicator
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-6 hidden md:flex items-center gap-2 text-secondary font-mono text-xs uppercase tracking-widest"
        >
          <span>Scroll down to explore</span>
          <ArrowDownRight size={14} className="animate-bounce" />
        </motion.div> */}
      </div>
    </section>
  );
}
