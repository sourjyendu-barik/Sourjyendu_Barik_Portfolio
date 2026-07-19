import { X, Printer, Download, Mail, Github, BookOpen, Star, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm" 
      />

      {/* Modal Card */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[90vh] md:h-auto max-h-[85vh] border border-border-subtle"
        id="resume-modal"
      >
        {/* Header toolbar */}
        <div className="px-6 py-4 bg-surface-container-low border-b border-border-subtle flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
            <span className="font-mono text-xs uppercase font-semibold text-secondary tracking-wider">
              Sourjyendu_Resume.pdf
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="p-2 hover:bg-surface-container rounded-lg text-secondary hover:text-primary transition-colors cursor-pointer"
              title="Print Resume"
            >
              <Printer size={16} />
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-surface-container rounded-full text-secondary hover:text-primary transition-colors cursor-pointer"
              id="close-resume-modal"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Scrollable Document Area */}
        <div className="flex-1 overflow-y-auto p-8 font-sans space-y-8 print:p-0">
          
          {/* Resume Header */}
          <div className="text-center md:text-left md:flex justify-between items-start border-b border-border-subtle pb-6">
            <div className="space-y-1">
              <h2 className="text-3xl font-bold tracking-tight text-primary">Sourjyendu Kumar Barik</h2>
              <h3 className="text-lg font-medium text-system-blue">Full Stack Developer (MERN)</h3>
              <p className="text-xs text-secondary leading-relaxed max-w-md">
                Dedicated Full Stack developer with expert capabilities across React, Node, Express, and MongoDB.
              </p>
            </div>
            <div className="mt-4 md:mt-0 space-y-1.5 text-xs text-secondary font-mono text-center md:text-right">
              <div className="flex items-center justify-center md:justify-end gap-1.5">
                <Mail size={12} className="text-system-blue" />
                <span>sourjyendubarik7798@gmail.com</span>
              </div>
              <div className="flex items-center justify-center md:justify-end gap-1.5">
                <Github size={12} className="text-system-blue" />
                <a href="https://github.com/sourjyendubarik7798" target="_blank" rel="noreferrer" className="hover:underline">
                  github.com/sourjyendubarik7798
                </a>
              </div>
              <p>Remote Work Ready / Worldwide</p>
            </div>
          </div>

          {/* Education & Objectives */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-4 space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-border-subtle pb-1 flex items-center gap-1.5">
                <BookOpen size={14} className="text-system-blue" />
                Education
              </h4>
              <div className="space-y-3">
                <div className="space-y-0.5">
                  <h5 className="text-xs font-bold text-primary">B.Tech / CS & Eng.</h5>
                  <p className="text-[11px] text-secondary">High-performance coding and algorithm studies</p>
                  <span className="inline-block text-[10px] font-mono bg-surface-container px-1.5 py-0.5 rounded text-secondary/80">
                    Graduated
                  </span>
                </div>
              </div>
            </div>

            <div className="md:col-span-8 space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-border-subtle pb-1 flex items-center gap-1.5">
                <Star size={14} className="text-system-blue" />
                Professional Summary
              </h4>
              <p className="text-xs text-secondary leading-relaxed">
                Detail-oriented MERN developer with robust experience designing and delivering clean endpoints, intuitive interfaces, and optimized database storage. Proven record building sophisticated lead management systems (Anvaya CRM) and bookstores (Book.com). Committed to writing modular, thoroughly commented, and scalable code templates.
              </p>
            </div>
          </div>

          {/* Technical Skills Category Matrix */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-border-subtle pb-1">
              Technical Expertise Matrix
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-surface-container-low rounded-xl border border-border-subtle">
                <span className="block text-xs font-bold text-primary mb-2">Frontend Stack</span>
                <p className="text-xs text-secondary leading-relaxed">
                  React, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap, Responsive UI design.
                </p>
              </div>
              <div className="p-4 bg-surface-container-low rounded-xl border border-border-subtle">
                <span className="block text-xs font-bold text-primary mb-2">Backend & Database</span>
                <p className="text-xs text-secondary leading-relaxed">
                  Node.js, Express.js, REST API Architecture, MongoDB Atlas, JSON schemas, routes.
                </p>
              </div>
              <div className="p-4 bg-surface-container-low rounded-xl border border-border-subtle">
                <span className="block text-xs font-bold text-primary mb-2">Tools & Platforms</span>
                <p className="text-xs text-secondary leading-relaxed">
                  Git & GitHub, Postman, Chrome DevTools, CodeSandbox, Lucide Icons, Vite development server.
                </p>
              </div>
            </div>
          </div>

          {/* Core Project Highlights */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-primary border-b border-border-subtle pb-1 flex items-center gap-1.5">
              <Trophy size={14} className="text-system-blue" />
              Core Project Highlights
            </h4>
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between items-baseline">
                  <h5 className="text-sm font-bold text-primary">Anvaya CRM Dashboard</h5>
                  <span className="text-[10px] font-mono text-secondary">React, Node, Express, MongoDB</span>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Integrated a full-stack dashboard utilizing real-time sales indicators, multi-agent allocation modules, and automated pipeline metrics. Optimized database lookups for high availability.
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between items-baseline">
                  <h5 className="text-sm font-bold text-primary">Book.com Marketplace</h5>
                  <span className="text-[10px] font-mono text-secondary">React, Node, Express, MongoDB</span>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Crafted a bookstore containing responsive catalog filters, detail presentation layers, wishlist counters, and reactive cart addition state using lightweight local handlers.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Footer actions block */}
        <div className="px-6 py-4 bg-surface-container-low border-t border-border-subtle flex justify-end gap-3 shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-secondary hover:text-primary transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-primary text-white text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-opacity-90 transition-opacity flex items-center gap-1.5 cursor-pointer"
          >
            <Printer size={14} />
            Print/Save
          </button>
        </div>
      </motion.div>
    </div>
  );
}
