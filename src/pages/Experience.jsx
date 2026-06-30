import React from 'react';
import { motion } from 'framer-motion';
import { cvData } from '../data/mockData';
import SEO from '../components/SEO';
import { Briefcase, GraduationCap, Cpu, Calendar, User, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  const { experience, professional_experience } = cvData;

  const allRoles = [
    ...(professional_experience || []),
    ...(experience || [])
  ];

  // Split roles into Professional (Industry) vs Academic (Research + Teaching)
  const professionalRoles = allRoles.filter(
    (exp) =>
      exp.role.toLowerCase().includes('developer') ||
      exp.role.toLowerCase().includes('engineer') ||
      exp.role.toLowerCase().includes('intern') ||
      exp.role.toLowerCase().includes('professional')
  );

  const academicRoles = allRoles.filter(
    (exp) =>
      !exp.role.toLowerCase().includes('developer') &&
      !exp.role.toLowerCase().includes('engineer') &&
      !exp.role.toLowerCase().includes('intern') &&
      !exp.role.toLowerCase().includes('professional')
  );

  const getRoleIcon = (roleName) => {
    const roleLower = roleName.toLowerCase();
    if (roleLower.includes('research')) {
      return <Cpu className="h-5 w-5 text-primary-700 dark:text-secondary-400" />;
    } else if (roleLower.includes('developer') || roleLower.includes('engineer')) {
      return <Briefcase className="h-5 w-5 text-emerald-500" />;
    } else {
      return <GraduationCap className="h-5 w-5 text-amber-500" />;
    }
  };

  const renderRoleCard = (exp) => (
    <motion.div
      key={`${exp.role}-${exp.period}`}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-all duration-300"
    >
      <div className="flex flex-wrap justify-between items-start gap-4 border-b border-slate-100 dark:border-slate-850 pb-4 mb-4">
        <div className="flex gap-3 items-center">
          <div className="p-2 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-xl flex items-center justify-center">
            {getRoleIcon(exp.role)}
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-955 dark:text-white">
              {exp.role}
            </h3>
            <p className="text-sm font-semibold text-primary-750 dark:text-secondary-400">
              {exp.lab}
            </p>
          </div>
        </div>
        
        <div className="flex flex-col sm:items-end text-xs font-medium text-slate-500">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-slate-400" />
            <span>{exp.period}</span>
          </div>
          {exp.supervisor && (
            <div className="flex items-center gap-1.5 mt-1.5 italic text-slate-450">
              <User className="h-3.5 w-3.5 text-slate-400" />
              <span>{exp.supervisor}</span>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Key Accomplishments & Responsibilities
        </h4>
        <ul className="space-y-2.5">
          {exp.responsibilities.map((resp, rIdx) => (
            <li key={rIdx} className="flex gap-2.5 text-sm text-slate-650 dark:text-slate-355 leading-relaxed">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-1" />
              <span>{resp}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );

  return (
    <>
      <SEO title="Experience" description="Academic research work, teaching assistantships, and professional industry software engineering roles." />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left">
        {/* Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold font-serif text-slate-955 dark:text-white">
            Experience
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Chronological log of my software engineering work alongside academic research and teaching roles.
          </p>
        </div>

        <div className="space-y-12">
          {/* Section 1: Professional Experience */}
          {professionalRoles.length > 0 && (
            <section className="space-y-6">
              <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-850 pb-2">
                <Briefcase className="h-5 w-5 text-emerald-500" />
                <h2 className="text-xl font-bold text-slate-950 dark:text-white uppercase tracking-wider">
                  Professional Experience
                </h2>
              </div>
              <div className="space-y-6">
                {professionalRoles.map((exp) => renderRoleCard(exp))}
              </div>
            </section>
          )}

          {/* Section 2: Research & Academic Experience */}
          {academicRoles.length > 0 && (
            <section className="space-y-6">
              <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-850 pb-2">
                <GraduationCap className="h-5 w-5 text-primary-700 dark:text-secondary-400" />
                <h2 className="text-xl font-bold text-slate-950 dark:text-white uppercase tracking-wider">
                  Research & Academic Experience
                </h2>
              </div>
              <div className="space-y-6">
                {academicRoles.map((exp) => renderRoleCard(exp))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
