import { useState } from "react";
import { motion } from "motion/react";
import {
  Code,
  Server,
  Wrench,
  Layers,
  Terminal,
  // ShieldCheck,
  // HelpCircle,
} from "lucide-react";
// import { TechItem } from '../types';
import { technologies } from "../Data/techs";
import { selfLearning } from "../Data/selfLearning";
export default function TechStack() {
  const [filter, setFilter] = useState<"all" | "frontend" | "backend" | "tool">(
    "all",
  );

  const categories = [
    { id: "all", label: "All Technologies", icon: <Layers size={14} /> },
    { id: "frontend", label: "Frontend", icon: <Code size={14} /> },
    { id: "backend", label: "Backend / Database", icon: <Server size={14} /> },
    { id: "tool", label: "Tools & Utilities", icon: <Wrench size={14} /> },
  ] as const;

  const filteredTech = technologies.filter(
    (tech) => filter === "all" || tech.category === filter,
  );

  return (
    <section
      id="tech-stack"
      className="py-24 px-6 bg-surface-container-low border-y border-border-subtle"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header section with border-l style from design layout */}
        <div className="mb-12 border-l-4 border-primary pl-6">
          <h2 className="font-sans text-3xl md:text-4xl font-semibold tracking-tight text-primary">
            Tech Stack
          </h2>
          <p className="text-secondary text-base mt-2">
            Technologies and tools I work with to build robust solutions.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10" id="tech-filters">
          {categories.map((cat) => (
            <button
              id={`tech-filter-${cat.id}`}
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-sans text-xs font-semibold uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                filter === cat.id
                  ? "bg-primary text-white border-primary shadow-sm"
                  : "bg-white text-secondary border-border-subtle hover:text-primary hover:border-secondary"
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Responsive Grid */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          id="tech-grid"
        >
          {filteredTech.map((tech, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              key={tech.name}
              className="bg-white p-5 rounded-xl border border-border-subtle shadow-sm flex flex-col justify-between group hover:shadow-md hover:scale-[1.02] hover:border-secondary/40 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="font-sans text-base font-semibold text-primary group-hover:text-system-blue transition-colors">
                  {tech.name}
                </span>
                <span className="text-secondary/40 group-hover:text-system-blue transition-colors">
                  {tech.category === "frontend" && <Code size={16} />}
                  {tech.category === "backend" && <Server size={16} />}
                  {tech.category === "tool" && <Wrench size={16} />}
                </span>
              </div>

              <span className="font-mono text-[10px] uppercase tracking-wider text-secondary/60">
                {tech.category === "frontend" && "Frontend Development"}
                {tech.category === "backend" && "Backend Logic"}
                {tech.category === "tool" && "Development Tool"}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Self-Taught and Quality Note */}
        <div className="mt-12 p-6 bg-white/50 border border-border-subtle rounded-xl flex items-start gap-4 max-w-2xl">
          <Terminal size={20} className="text-system-blue shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-sans text-sm font-semibold text-primary">
              Continuous Learning
            </h4>
            <p className="font-sans text-xs text-secondary leading-relaxed">
              {selfLearning}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
