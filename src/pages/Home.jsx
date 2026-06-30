import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { profileData, publicationsData, blogData } from '../data/mockData';
import profileImg from '../assets/profilepicture.png';
import PubCard from '../components/PubCard';
import BlogCard from '../components/BlogCard';
import SEO from '../components/SEO';
import { ArrowRight, Download, Mail, BookOpen, GraduationCap, FileText, Activity } from 'lucide-react';

export default function Home() {
  const { name, title, affiliation, researchInterests, stats, socialLinks } = profileData;

  // Get featured items (top 2 of each)
  const featuredPubs = publicationsData.slice(0, 2);
  const featuredBlogs = blogData.slice(0, 2);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <>
      <SEO title="Home" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20"
        >
          {/* Profile Text */}
          <motion.div variants={itemVariants} className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 dark:bg-slate-800 text-primary-850 dark:text-secondary-400 text-xs font-semibold">
              <Activity className="h-3.5 w-3.5 animate-pulse" /> Available for PhD Positions & Collaborations
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 dark:text-white leading-tight">
              Hi, I'm <span className="text-primary-700 dark:text-secondary-400 font-serif">{name}</span>
            </h1>
            
            <p className="text-xl font-medium text-slate-700 dark:text-slate-300">
              {title}
            </p>
            
            <p className="text-md text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              I am an undergraduate researcher passionate about artificial intelligence, healthcare, and software systems. 
              Currently investigating self-supervised learning and multimodal architectures for early clinical diagnosis.
            </p>

            {/* Research Interests Tags */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Primary Focus Areas</span>
              <div className="flex flex-wrap gap-2">
                {researchInterests.slice(0, 4).map((interest) => (
                  <span 
                    key={interest}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-medium text-slate-755 dark:text-slate-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/publications"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary-700 hover:bg-primary-800 dark:bg-secondary-600 dark:hover:bg-secondary-750 text-white font-semibold shadow-sm transition-colors text-sm"
              >
                View Publications <BookOpen className="h-4 w-4" />
              </Link>
              
              <Link
                to="/cv"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-250 font-semibold shadow-sm transition-colors text-sm"
              >
                Academic CV <FileText className="h-4 w-4" />
              </Link>
              
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-250 font-semibold transition-colors text-sm"
              >
                Contact Me <Mail className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {/* Profile Image card */}
          <motion.div 
            variants={itemVariants} 
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative group max-w-sm">
              {/* Back decoration gradient */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-primary-600 to-secondary-500 opacity-30 blur group-hover:opacity-50 transition duration-1000"></div>
              
              <div className="relative bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
                <img 
                  src={profileImg} 
                  alt={name} 
                  className="rounded-xl w-full object-cover aspect-square"
                />
                
                {/* Micro details */}
                <div className="mt-4 text-center">
                  <span className="font-serif font-bold text-slate-900 dark:text-white block">{name}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block mt-0.5">{affiliation}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Statistics Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {[
            { label: 'Publications', value: stats.publications, desc: 'Peer-reviewed & Preprints' },
            { label: 'Research Projects', value: stats.projects, desc: 'AI, Healthcare & MLOps' },
            { label: 'Blog Articles', value: stats.blogArticles, desc: 'Technical & Reviews' },
            { label: 'Citations (Google Scholar)', value: stats.citations, desc: 'Academic citations' },
          ].map((stat, idx) => (
            <div 
              key={idx} 
              className="p-5 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
            >
              <span className="text-3xl sm:text-4xl font-extrabold text-primary-700 dark:text-secondary-400 block font-mono">
                {stat.value}+
              </span>
              <span className="text-sm font-semibold text-slate-900 dark:text-white block mt-2">
                {stat.label}
              </span>
              <span className="text-xs text-slate-400 block mt-1">
                {stat.desc}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Featured Publications */}
        <section className="mb-20 text-left">
          <div className="flex justify-between items-end mb-8 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-950 dark:text-white">
                Featured Publications
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Selected peer-reviewed articles and preprints in AI & healthcare.
              </p>
            </div>
            <Link 
              to="/publications" 
              className="inline-flex items-center gap-1 text-sm font-bold text-primary-750 dark:text-secondary-400 hover:gap-2 transition-all whitespace-nowrap"
            >
              All Publications <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          
          <div className="space-y-6">
            {featuredPubs.map((pub) => (
              <PubCard key={pub.id} pub={pub} />
            ))}
          </div>
        </section>

        {/* Featured Blog Posts */}
        <section className="mb-10 text-left">
          <div className="flex justify-between items-end mb-8 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-950 dark:text-white">
                Recent Research Notes & Articles
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Insights, paper reviews, and experiment logs.
              </p>
            </div>
            <Link 
              to="/blog" 
              className="inline-flex items-center gap-1 text-sm font-bold text-primary-750 dark:text-secondary-400 hover:gap-2 transition-all"
            >
              All Articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
