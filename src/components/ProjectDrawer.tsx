import { AnimatePresence, motion } from "motion/react";
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Github,
  PlayCircle,
  X,
} from "lucide-react";

import { Project } from "../types";

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDrawer({
  project,
  onClose,
}: ProjectDrawerProps) {
  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 24,
            }}
            className="relative h-full w-full overflow-y-auto bg-white shadow-2xl md:max-w-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white p-6">
              <div>
                <span className="text-system-blue text-xs font-bold uppercase tracking-widest">
                  Project
                </span>

                <h2 className="mt-2 text-3xl font-bold">{project.title}</h2>
              </div>

              <button
                onClick={onClose}
                className="rounded-full p-2 transition hover:bg-gray-100"
              >
                <X />
              </button>
            </div>

            <div className="p-6">
              <img
                src={
                  project.imageUrl ||
                  "https://placehold.co/900x600?text=Project"
                }
                alt={project.title}
                className="h-72 w-full rounded-xl object-cover"
              />

              {/* Overview */}
              <div className="mt-8">
                <h3 className="text-sm font-semibold uppercase">Overview</h3>

                <p className="mt-3 leading-7 text-secondary">
                  {project.longDescription}
                </p>
              </div>

              {/* Features */}
              <div className="mt-8">
                <h3 className="mb-4 text-sm font-semibold uppercase">
                  Features
                </h3>

                <div className="space-y-3">
                  {project.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-system-blue" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* References */}
              <div className="mt-10">
                <h3 className="mb-4 text-sm font-semibold uppercase">
                  References
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-lg bg-primary py-3 text-white transition hover:opacity-90"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                  )}
                  {/* 
                  {project.liveVideo && (
                    <a
                      href={project.liveVideo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-lg border py-3 transition hover:bg-gray-50"
                    >
                      <PlayCircle size={18} />
                      Demo Video
                    </a>
                  )} */}

                  {/* {project.expVideo && (
                    <a
                      href={project.expVideo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-lg border py-3 transition hover:bg-gray-50"
                    >
                      <BookOpen size={18} />
                      Explanation
                    </a>
                  )} */}

                  {project.frontendRepo && (
                    <a
                      href={project.frontendRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-lg border py-3 transition hover:bg-gray-50"
                    >
                      <Github size={18} />
                      Frontend Repo
                    </a>
                  )}

                  {project.backendRepo && (
                    <a
                      href={project.backendRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-lg border py-3 transition hover:bg-gray-50"
                    >
                      <Github size={18} />
                      Backend Repo
                    </a>
                  )}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mt-10">
                <h3 className="mb-4 text-sm font-semibold uppercase">
                  Tech Stack
                </h3>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-surface-container-high px-3 py-1 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
