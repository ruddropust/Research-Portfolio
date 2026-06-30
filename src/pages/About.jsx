import React from 'react';
import { motion } from 'framer-motion';
import { profileData, cvData } from '../data/mockData';
import SEO from '../components/SEO';
import { GraduationCap, Award, Compass, Heart, BookOpen, Brain } from 'lucide-react';

export default function About() {
  const { biography, researchInterests } = profileData;
  const { education } = cvData;

  // Let's create an import of motion from 'framer-motion'
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  // Provide details for the cards
  const detailedInterests = [
    {
      title: "Medical Image Analysis",
      desc: "Developing 3D CNNs and hybrid Transformer architectures to classify MRI scans, detect tumors, and segment optic discs. Strongly focused on high-throughput, low-latency architectures suitable for clinical integration.",
      icon: <GraduationCap className="h-6 w-6 text-primary-700 dark:text-secondary-400" />
    },
    {
      title: "LLMs & Vision-Language Models (VLM)",
      desc: "Exploring Large Language Models and Vision-Language architectures (multimodal alignment, cross-modal attention, and visual QA) for clinical report generation, medical summaries, and multimodal reasoning.",
      icon: <Brain className="h-6 w-6 text-indigo-500" />
    },
    {
      title: "Self-Supervised Learning",
      desc: "Investigating contrastive and non-contrastive representation learning schemes (SimCLR, BYOL) for bio-signals and raw imaging datasets where hand-crafted labels are expensive or scarce.",
      icon: <Heart className="h-6 w-6 text-rose-500" />
    },
    {
      title: "Explainable AI (XAI)",
      desc: "Exploring post-hoc visual attribution methodologies (Grad-CAM, Integrated Gradients) to make deep network decisions transparent, auditable, and trustworthy for medical professionals.",
      icon: <Compass className="h-6 w-6 text-amber-500" />
    },
    {
      title: "Graph Neural Networks",
      desc: "Representing functional connectivity matrices of brain MRIs as graphs, and applying edge-conditioned convolutions and graph attention networks to identify neurodevelopmental markers.",
      icon: <BookOpen className="h-6 w-6 text-emerald-500" />
    }
  ];

  return (
    <>
      <SEO title="About Me" description="Detailed academic biography, education, research vision, and primary research interests." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="space-y-12"
        >
          {/* Header */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
            <h1 className="text-3xl sm:text-4xl font-bold font-serif text-slate-950 dark:text-white">
              About Me
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              My academic journey, research motivations, and educational history.
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Biography & Vision */}
            <div className="lg:col-span-7 space-y-8">
              <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
                <h2 className="text-xl font-bold text-slate-955 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-800/80 pb-2">
                  Academic Biography
                </h2>
                <div className="text-slate-650 dark:text-slate-350 space-y-4 leading-relaxed whitespace-pre-line text-sm sm:text-base">
                  {biography}
                </div>
              </section>

              <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
                <h2 className="text-xl font-bold text-slate-955 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-800/80 pb-2">
                  Research Vision & Career Objectives
                </h2>
                <div className="text-slate-650 dark:text-slate-350 space-y-4 text-sm sm:text-base leading-relaxed">
                  <p>
                    My immediate goal is to secure a Ph.D. position in Computer Science with a focus on Deep Learning for Healthcare. 
                    I envision developing a new class of <strong>self-supervised medical models</strong> that can train across multiple medical modalities 
                    (imaging, clinical notes, genetics) and operate robustly across hospitals with different scanning hardware.
                  </p>
                  <p>
                    Ultimately, I aspire to become a university professor and direct an academic research lab. I believe in bridging the gap between 
                    advanced machine learning theory and clinical practice by creating models that are not only statistically superior but also 
                    physically explainable and easy to audit.
                  </p>
                </div>
              </section>
            </div>

            {/* Right Column: Education & Interests */}
            <div className="lg:col-span-5 space-y-8">
              {/* Education Timeline */}
              <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
                <h2 className="text-xl font-bold text-slate-955 dark:text-white mb-6 border-b border-slate-100 dark:border-slate-800/80 pb-2">
                  Education
                </h2>
                <div className="relative border-l-2 border-slate-200 dark:border-slate-800 pl-4 ml-2 space-y-8">
                  {education.map((edu, idx) => (
                    <div key={idx} className="relative">
                      {/* Timeline Dot */}
                      <span className="absolute -left-[25px] top-1.5 bg-primary-700 dark:bg-secondary-500 rounded-full h-3 w-3 border-2 border-white dark:border-slate-900"></span>
                      
                      <h3 className="font-bold text-slate-950 dark:text-white text-md">
                        {edu.degree}
                      </h3>
                      <p className="text-xs font-semibold text-primary-750 dark:text-secondary-400 mt-1">
                        {edu.institution}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {edu.period}
                      </p>
                      <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-350 list-disc list-outside pl-4">
                        {edu.details.map((detail, dIdx) => (
                          <li key={dIdx}>{detail}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Quick Interests Tags */}
              <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
                <h2 className="text-xl font-bold text-slate-955 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-800/80 pb-2">
                  Core Interests
                </h2>
                <div className="flex flex-wrap gap-2">
                  {researchInterests.map((interest) => (
                    <span 
                      key={interest}
                      className="px-3 py-1.5 rounded-lg bg-primary-50 dark:bg-slate-800 text-xs font-semibold text-primary-850 dark:text-secondary-300"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </section>
            </div>

          </div>

          {/* Research Interest Cards (Detailed Grid) */}
          <section className="mt-12">
            <h2 className="text-2xl font-bold font-serif text-slate-955 dark:text-white mb-8 border-b border-slate-200 dark:border-slate-800 pb-4">
              Focus Areas & Active Explorations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {detailedInterests.map((interest, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm flex gap-4 hover:shadow-md transition-shadow duration-300"
                >
                  <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl flex-shrink-0 h-12 w-12 flex items-center justify-center border border-slate-150 dark:border-slate-850">
                    {interest.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-950 dark:text-white text-md">
                      {interest.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-350 mt-2 leading-relaxed">
                      {interest.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

        </motion.div>
      </div>
    </>
  );
}
