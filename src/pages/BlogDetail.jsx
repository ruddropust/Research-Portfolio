import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { blogData } from '../data/mockData';
import SEO from '../components/SEO';
import { ArrowLeft, Calendar, Clock, Tag, List } from 'lucide-react';

export default function BlogDetail() {
  const { id } = useParams();

  const blog = useMemo(() => {
    return blogData.find((item) => item.id === id);
  }, [id]);

  // Generate Table of Contents by parsing headings in markdown content
  const toc = useMemo(() => {
    if (!blog) return [];
    const lines = blog.content.split('\n');
    const headings = [];
    let inCodeBlock = false;

    for (let line of lines) {
      if (line.trim().startsWith('```')) {
        inCodeBlock = !inCodeBlock;
        continue;
      }
      if (inCodeBlock) continue;

      // Match ## or ### headings
      const match = line.match(/^(#{2,3})\s+(.*)$/);
      if (match) {
        const level = match[1].length;
        const text = match[2].trim();
        // Generate matching ID (remove special characters and replace space with dash)
        const headingId = text
          .toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-');
        headings.push({ level, text, id: headingId });
      }
    }
    return headings;
  }, [blog]);

  if (!blog) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">Article Not Found</h2>
        <p className="text-sm text-slate-500 mt-2">The article you are looking for does not exist.</p>
        <Link to="/blog" className="mt-4 inline-flex items-center gap-2 text-primary-700 dark:text-secondary-400 font-semibold hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to Blog
        </Link>
      </div>
    );
  }

  // Custom markdown renderers for tailwind support and custom header anchor IDs
  const MarkdownComponents = {
    h1: ({ children, ...props }) => {
      const text = String(children);
      const headingId = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
      return (
        <h1 id={headingId} className="text-3xl font-serif font-bold text-slate-900 dark:text-white mt-10 mb-4 pb-2 border-b border-slate-200 dark:border-slate-850" {...props}>
          {children}
        </h1>
      );
    },
    h2: ({ children, ...props }) => {
      const text = String(children);
      const headingId = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
      return (
        <h2 id={headingId} className="text-2xl font-serif font-bold text-slate-900 dark:text-white mt-8 mb-4" {...props}>
          {children}
        </h2>
      );
    },
    h3: ({ children, ...props }) => {
      const text = String(children);
      const headingId = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
      return (
        <h3 id={headingId} className="text-xl font-bold text-slate-900 dark:text-white mt-6 mb-3" {...props}>
          {children}
        </h3>
      );
    },
    p: ({ children, ...props }) => (
      <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4 text-sm sm:text-base" {...props}>
        {children}
      </p>
    ),
    ul: ({ children, ...props }) => (
      <ul className="list-disc list-outside pl-5 mb-4 text-slate-700 dark:text-slate-350 space-y-1.5 text-sm sm:text-base" {...props}>
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol className="list-decimal list-outside pl-5 mb-4 text-slate-700 dark:text-slate-350 space-y-1.5 text-sm sm:text-base" {...props}>
        {children}
      </ol>
    ),
    li: ({ children, ...props }) => <li {...props}>{children}</li>,
    blockquote: ({ children, ...props }) => (
      <blockquote className="border-l-4 border-primary-600 dark:border-secondary-500 pl-4 py-1 italic bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 rounded-r-lg my-6" {...props}>
        {children}
      </blockquote>
    ),
    table: ({ children, ...props }) => (
      <div className="overflow-x-auto my-6 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
        <table className="w-full text-sm text-left border-collapse" {...props}>
          {children}
        </table>
      </div>
    ),
    thead: ({ children, ...props }) => (
      <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-white font-semibold border-b border-slate-200 dark:border-slate-800" {...props}>
        {children}
      </thead>
    ),
    tbody: ({ children, ...props }) => <tbody className="divide-y divide-slate-100 dark:divide-slate-800" {...props}>{children}</tbody>,
    tr: ({ children, ...props }) => <tr className="hover:bg-slate-50/40 dark:hover:bg-slate-900/30" {...props}>{children}</tr>,
    th: ({ children, ...props }) => <th className="px-4 py-3" {...props}>{children}</th>,
    td: ({ children, ...props }) => <td className="px-4 py-3 text-slate-650 dark:text-slate-350" {...props}>{children}</td>,
    code: ({ className, children, ...props }) => {
      const match = /language-(\w+)/.exec(className || '');
      const isInline = !match;
      return !isInline ? (
        <SyntaxHighlighter
          style={vscDarkPlus}
          language={match[1]}
          PreTag="div"
          className="rounded-lg my-4 text-xs sm:text-sm shadow-sm"
          {...props}
        >
          {String(children).replace(/\n$/, '')}
        </SyntaxHighlighter>
      ) : (
        <code className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 px-1.5 py-0.5 rounded font-mono text-xs sm:text-sm border border-slate-200/50 dark:border-slate-700/50" {...props}>
          {children}
        </code>
      );
    }
  };

  return (
    <>
      <SEO title={blog.title} description={blog.summary} keywords={blog.tags} ogType="article" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left">
        {/* Back navigation */}
        <Link 
          to="/blog" 
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-primary-750 dark:hover:text-secondary-400 transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Articles
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Metadata and Dynamic TOC Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            
            {/* Metadata Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-primary-100 text-primary-850 dark:bg-slate-800 dark:text-secondary-400">
                {blog.category}
              </span>
              
              <h1 className="text-xl font-bold text-slate-950 dark:text-white mt-4 leading-snug">
                {blog.title}
              </h1>

              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-850 space-y-2 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" /> Published: <span className="font-semibold">{blog.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" /> Reading Time: <span className="font-semibold">{blog.readingTime}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-850">
                <div className="flex flex-wrap gap-1.5">
                  {blog.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="inline-flex items-center gap-0.5 text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-655 dark:text-slate-350 px-2 py-0.5 rounded"
                    >
                      <Tag className="h-2.5 w-2.5" /> {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Table of Contents Card */}
            {toc.length > 0 && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-850 pb-2">
                  <List className="h-4 w-4" /> Table of Contents
                </h3>
                <nav className="space-y-2.5 text-xs">
                  {toc.map((heading, idx) => (
                    <a
                      key={idx}
                      href={`#${heading.id}`}
                      className={`block font-medium hover:text-primary-750 dark:hover:text-secondary-400 transition-colors ${
                        heading.level === 3 ? 'pl-4 text-slate-450 dark:text-slate-450' : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {heading.text}
                    </a>
                  ))}
                </nav>
              </div>
            )}
          </aside>

          {/* Right Column: Article Content */}
          <main className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-10 shadow-sm">
            <article className="prose prose-slate dark:prose-invert max-w-none">
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]} 
                components={MarkdownComponents}
              >
                {blog.content}
              </ReactMarkdown>
            </article>
          </main>

        </div>
      </div>
    </>
  );
}
