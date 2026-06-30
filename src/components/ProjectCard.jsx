import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Cpu, Database, Award, HelpCircle } from 'lucide-react';
import { Github } from './BrandIcons';

export default function ProjectCard({ project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full"
    >
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex justify-between items-center gap-2 mb-3">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary-100 text-primary-800 dark:bg-slate-800 dark:text-slate-350">
              {project.category}
            </span>
          </div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 line-clamp-2">
            {project.title}
          </h3>

          {/* Details list */}
          <div className="space-y-4 text-sm">
            {/* Problem Statement */}
            <div className="flex gap-2.5">
              <HelpCircle className="h-5 w-5 text-rose-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-950 dark:text-white block">Problem Statement</span>
                <p className="text-slate-650 dark:text-slate-350 mt-0.5">{project.problem}</p>
              </div>
            </div>

            {/* Methodology */}
            <div className="flex gap-2.5">
              <Cpu className="h-5 w-5 text-primary-600 dark:text-secondary-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-950 dark:text-white block">Methodology</span>
                <p className="text-slate-650 dark:text-slate-350 mt-0.5">{project.methodology}</p>
              </div>
            </div>

            {/* Dataset */}
            <div className="flex gap-2.5">
              <Database className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-950 dark:text-white block">Dataset</span>
                <p className="text-slate-650 dark:text-slate-350 mt-0.5">{project.dataset}</p>
              </div>
            </div>

            {/* Results */}
            <div className="flex gap-2.5">
              <Award className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-950 dark:text-white block">Key Results</span>
                <p className="text-slate-650 dark:text-slate-350 mt-0.5">{project.results}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-6">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.techUsed.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-4 border-t border-slate-100 dark:border-slate-800 pt-4 text-xs font-semibold">
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-slate-600 dark:text-slate-350 hover:text-primary-700 dark:hover:text-secondary-400 transition-colors"
              >
                <Github className="h-4 w-4" /> Code Repository
              </a>
            )}
            {project.paperLink && (
              <a
                href={project.paperLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-slate-600 dark:text-slate-355 hover:text-primary-700 dark:hover:text-secondary-400 transition-colors"
              >
                <FileText className="h-4 w-4" /> Pre-print / Paper
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
