import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Code, Share2, Clipboard, ClipboardCheck, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';

export default function PubCard({ pub }) {
  const [showAbstract, setShowAbstract] = useState(false);
  const [showCitation, setShowCitation] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(pub.citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const badgeColors = {
    Journal: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800',
    Conference: 'bg-primary-50 text-primary-700 border-primary-200 dark:bg-primary-950/40 dark:text-primary-400 dark:border-primary-800',
    Preprint: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      className="p-6 mb-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
        {/* Type Badge */}
        <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${badgeColors[pub.type] || 'bg-slate-100 text-slate-700'}`}>
          {pub.type}
        </span>
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {pub.year}
        </span>
      </div>

      <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
        {pub.title}
      </h3>

      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        {pub.authors}
      </p>

      <p className="mt-1 text-sm font-medium italic text-slate-700 dark:text-slate-200">
        {pub.venue}
      </p>

      {pub.doi && (
        <a
          href={`https://doi.org/${pub.doi}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center mt-2 text-xs font-mono text-primary-600 dark:text-secondary-400 hover:underline"
        >
          DOI: {pub.doi} <ExternalLink className="h-3 w-3 ml-0.5" />
        </a>
      )}

      {/* Buttons Row */}
      <div className="flex flex-wrap gap-3 mt-4 text-xs font-medium">
        {pub.pdfLink && (
          <a
            href={pub.pdfLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-250 transition-colors"
          >
            <FileText className="h-4 w-4" /> PDF
          </a>
        )}
        
        {pub.codeLink && (
          <a
            href={pub.codeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-250 transition-colors"
          >
            <Code className="h-4 w-4" /> Code
          </a>
        )}

        <button
          onClick={() => setShowAbstract(!showAbstract)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-250 transition-colors"
        >
          Abstract {showAbstract ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>

        <button
          onClick={() => {
            setShowCitation(!showCitation);
            if (!showCitation && copied) setCopied(false);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-250 transition-colors"
        >
          Cite <Share2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Expandable Abstract Panel */}
      <AnimatePresence>
        {showAbstract && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-4 p-4 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-150 dark:border-slate-850 text-sm leading-relaxed text-slate-650 dark:text-slate-350 abstract-text">
              <span className="font-semibold block mb-1">Abstract:</span>
              {pub.abstract}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expandable Citation Panel */}
      <AnimatePresence>
        {showCitation && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-4 relative p-4 rounded-lg bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto border border-slate-800">
              <span className="font-semibold text-slate-400 block mb-2 font-sans select-none">BibTeX Citation:</span>
              <pre className="pr-12 text-left whitespace-pre">{pub.citation}</pre>
              <button
                onClick={copyToClipboard}
                className="absolute top-4 right-4 p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                title="Copy BibTeX to Clipboard"
              >
                {copied ? <ClipboardCheck className="h-4 w-4 text-emerald-400" /> : <Clipboard className="h-4 w-4" />}
              </button>
              {copied && (
                <span className="absolute top-12 right-4 text-[10px] text-emerald-400 font-sans select-none">
                  Copied!
                </span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
