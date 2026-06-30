import React from 'react';
import { projectsData } from '../data/mockData';
import ProjectCard from '../components/ProjectCard';
import SEO from '../components/SEO';

export default function Projects() {
  return (
    <>
      <SEO title="Research Projects" description="Technical research projects covering federated learning, explainable AI, clinical NLP, and reproducible MLOps." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left">
        {/* Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold font-serif text-slate-950 dark:text-white">
            Research Projects
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Academic projects focusing on solving fundamental challenges in deep learning applications.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </>
  );
}
