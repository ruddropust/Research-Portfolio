import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export default function BlogCard({ blog }) {
  const categoryColors = {
    'Research Notes': 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-800',
    'Literature Reviews': 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-400 dark:border-purple-800',
    'Paper Summaries': 'bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/40 dark:text-pink-400 dark:border-pink-800',
    'Experiment Logs': 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/40 dark:text-orange-400 dark:border-orange-800',
    'Tutorials': 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/40 dark:text-teal-400 dark:border-teal-800',
    'Technical Articles': 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <div className="flex flex-wrap gap-2 items-center mb-3">
          <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${categoryColors[blog.category] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
            {blog.category}
          </span>
          <div className="flex items-center text-xs text-slate-400 gap-3 ml-auto">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" /> {blog.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" /> {blog.readingTime}
            </span>
          </div>
        </div>

        <Link to={`/blog/${blog.id}`} className="block group">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary-750 dark:group-hover:text-secondary-400 transition-colors line-clamp-2">
            {blog.title}
          </h3>
        </Link>

        <p className="mt-3 text-sm text-slate-600 dark:text-slate-350 line-clamp-3">
          {blog.summary}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap gap-1.5 items-center justify-between">
        <div className="flex flex-wrap gap-1">
          {blog.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="text-[10px] bg-slate-100 text-slate-655 dark:bg-slate-800 dark:text-slate-350 px-2 py-0.5 rounded">
              #{tag}
            </span>
          ))}
        </div>
        <Link
          to={`/blog/${blog.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-700 dark:text-secondary-400 hover:gap-2.5 transition-all"
        >
          Read Article <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}
