import React from 'react';
import { Link } from 'react-router-dom';
import { profileData } from '../data/mockData';
import { Mail, GraduationCap } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { socialLinks, affiliation } = profileData;

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Info section */}
          <div>
            <span className="font-serif text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              Md&nbsp;Habibul&nbsp;Islam
            </span>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {affiliation}
            </p>
            <p className="mt-1 text-sm text-slate-400 dark:text-slate-500">
              Focusing on Healthcare AI & Medical Image Processing.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:justify-self-center">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/about" className="hover:text-primary-700 dark:hover:text-secondary-400 transition-colors">
                  Academic Bio
                </Link>
              </li>
              <li>
                <Link to="/experience" className="hover:text-primary-700 dark:hover:text-secondary-400 transition-colors">
                  Experience
                </Link>
              </li>
              <li>
                <Link to="/publications" className="hover:text-primary-700 dark:hover:text-secondary-400 transition-colors">
                  Publications
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-primary-700 dark:hover:text-secondary-400 transition-colors">
                  Research Projects
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-primary-700 dark:hover:text-secondary-400 transition-colors">
                  Academic Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Academic & Social Profiles */}
          <div className="md:justify-self-end">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wider">
              Academic Profiles
            </h3>
            <div className="flex space-x-4 mt-4">
              <a
                href={socialLinks.scholar}
                target="_blank"
                rel="noopener noreferrer"
                title="Google Scholar"
                className="p-2 bg-slate-100 hover:bg-primary-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full transition-colors"
              >
                <GraduationCap className="h-5 w-5 text-primary-700 dark:text-secondary-400" />
              </a>
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                className="p-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                className="p-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${profileData.email}`}
                title="Email"
                className="p-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <div className="mt-4 text-xs text-slate-400">
              <span className="font-semibold">ORCID: </span>
              <a href={socialLinks.orcid} target="_blank" rel="noopener noreferrer" className="hover:underline">
                0000-0002-1825-0097
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-850 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400">
          <p>&copy; {currentYear} {profileData.name}. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed for Academia & Research Collaborations.</p>
        </div>
      </div>
    </footer>
  );
}
