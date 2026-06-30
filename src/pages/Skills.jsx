import React from 'react';
import { motion } from 'framer-motion';
import { skillsData } from '../data/mockData';
import SEO from '../components/SEO';
import { Cpu, Code, Shield, HelpCircle, Terminal } from 'lucide-react';

export default function Skills() {
  const { aiMl, programming, devOps, research, tools } = skillsData;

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

  const categories = [
    {
      title: "AI/ML Skills",
      icon: <Cpu className="h-6 w-6 text-primary-750 dark:text-secondary-400" />,
      skills: aiMl,
      color: "border-primary-100 dark:border-slate-800"
    },
    {
      title: "Programming Languages",
      icon: <Code className="h-6 w-6 text-emerald-500" />,
      skills: programming,
      color: "border-emerald-100 dark:border-slate-800"
    },
    {
      title: "DevOps & Infrastructure",
      icon: <Terminal className="h-6 w-6 text-amber-500" />,
      skills: devOps,
      color: "border-amber-100 dark:border-slate-800"
    },
    {
      title: "Research Methodology",
      icon: <Shield className="h-6 w-6 text-rose-500" />,
      skills: research,
      color: "border-rose-100 dark:border-slate-800"
    }
  ];

  return (
    <>
      <SEO title="Technical Skills" description="Technical skill assessment covering deep learning frameworks, programming languages, DevOps systems, and scientific writing." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left">
        {/* Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold font-serif text-slate-950 dark:text-white">
            Technical Skills
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Technical expertise, developer operations systems, and research capabilities.
          </p>
        </div>

        {/* Skills Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
        >
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className={`bg-white dark:bg-slate-900 border ${cat.color} rounded-2xl p-6 shadow-sm flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center gap-3 mb-6 border-b border-slate-100 dark:border-slate-850 pb-3">
                  <div className="p-2 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-150 dark:border-slate-850">
                    {cat.icon}
                  </div>
                  <h2 className="text-lg font-bold text-slate-950 dark:text-white">
                    {cat.title}
                  </h2>
                </div>

                <div className="space-y-4">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-1.5">
                      <div className="flex justify-between text-sm">
                        <span className="font-semibold text-slate-755 dark:text-slate-350">
                          {skill.name}
                        </span>
                        <span className="font-mono text-xs text-slate-405 dark:text-slate-450">
                          {skill.level}
                        </span>
                      </div>
                      {/* Sub-bar representation */}
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            cat.title.includes('AI') ? 'bg-primary-700 dark:bg-secondary-500' :
                            cat.title.includes('Prog') ? 'bg-emerald-500' :
                            cat.title.includes('Dev') ? 'bg-amber-500' : 'bg-rose-500'
                          }`}
                          style={{ width: skill.level === 'Advanced' ? '90%' : '70%' }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tools and Frameworks Tags Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-6 border-b border-slate-100 dark:border-slate-850 pb-3">
            <div className="p-2 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-150 dark:border-slate-850">
              <HelpCircle className="h-6 w-6 text-indigo-500" />
            </div>
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">
              Tools & Frameworks
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {tools.map((tool) => (
              <span
                key={tool}
                className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 dark:bg-slate-950 dark:border-slate-800 dark:hover:bg-slate-900 text-xs font-mono text-slate-655 dark:text-slate-350 transition-colors"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
}
