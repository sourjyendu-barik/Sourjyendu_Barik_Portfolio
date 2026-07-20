import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ExternalLink, Github, PlayCircle } from "lucide-react";
import ProjectDrawer from "./ProjectDrawer";
import { projectsData } from "../Data/projects";
import { Project } from "../types";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="work" className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="mb-12 border-l-4 border-primary pl-5">
          <span className="font-mono text-xs uppercase tracking-widest text-system-blue font-bold">
            Featured Projects
          </span>

          <h2 className="text-4xl font-bold mt-2">Featured Work</h2>

          <p className="text-secondary mt-2">Full Stack MERN Applications</p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projectsData.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={
                    project.imageUrl ||
                    "https://placehold.co/600x400?text=Project"
                  }
                  alt={project.title}
                  className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-bold group-hover:text-system-blue transition-colors">
                    {project.title}
                  </h3>

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>

                <p className="mt-3 text-sm text-secondary line-clamp-3">
                  {project.longDescription}
                </p>

                {/* Reference Links */}
                <div className="mt-5 grid grid-cols-2 gap-2">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-gray-50"
                    >
                      <ExternalLink size={15} />
                      Demo
                    </a>
                  )}

                  {project.liveVideo && (
                    <a
                      href={project.liveVideo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-gray-50"
                    >
                      <PlayCircle size={15} />
                      Video
                    </a>
                  )}

                  {project.frontendRepo && (
                    <a
                      href={project.frontendRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-gray-50"
                    >
                      <Github size={15} />
                      Frontend
                    </a>
                  )}

                  {project.backendRepo && (
                    <a
                      href={project.backendRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium hover:bg-gray-50"
                    >
                      <Github size={15} />
                      Backend
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
