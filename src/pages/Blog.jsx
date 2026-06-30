import React, { useState, useMemo } from 'react';
import { blogData } from '../data/mockData';
import BlogCard from '../components/BlogCard';
import SEO from '../components/SEO';
import { Search, BookOpen, Inbox } from 'lucide-react';

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Research Notes',
    'Literature Reviews',
    'Paper Summaries',
    'Tutorials',
    'Experiment Logs',
    'Technical Articles',
  ];

  const filteredBlogs = useMemo(() => {
    return blogData.filter((blog) => {
      // 1. Category Filter
      const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory;

      // 2. Search query (title, summary, tags)
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        blog.title.toLowerCase().includes(query) ||
        blog.summary.toLowerCase().includes(query) ||
        blog.tags.some((tag) => tag.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <>
      <SEO title="Academic Blog" description="Research notes, paper summaries, literature reviews, and experiment logs in Deep Learning." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left">
        {/* Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold font-serif text-slate-950 dark:text-white">
            Research Blog
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Articles, experiment write-ups, paper summaries, and technical research notes.
          </p>
        </div>

        {/* Layout: Sidebar Filter & Search + Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Category Filters & Search */}
          <div className="lg:col-span-4 space-y-6">
            {/* Search Input */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
                Search Articles
              </h3>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search title, content, tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-350 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-600 dark:focus:ring-secondary-500 text-sm"
                />
              </div>
            </div>

            {/* Category Filter list */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
                Categories
              </h3>
              <div className="flex flex-col gap-1.5">
                {categories.map((category) => {
                  const count = category === 'All' 
                    ? blogData.length 
                    : blogData.filter(b => b.category === category).length;

                  return (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`flex justify-between items-center px-3 py-2 rounded-lg text-xs font-semibold text-left transition-colors ${
                        selectedCategory === category
                          ? 'bg-primary-50 text-primary-750 dark:bg-slate-800 dark:text-secondary-400'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <span>{category}</span>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-505 dark:text-slate-400">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Blogs Grid */}
          <div className="lg:col-span-8 space-y-6">
            {filteredBlogs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredBlogs.map((blog) => (
                  <BlogCard key={blog.id} blog={blog} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
                <Inbox className="h-10 w-10 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
                <h3 className="text-md font-bold text-slate-800 dark:text-slate-200">No Articles Found</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                  No articles matched your current query or category selection. Try clearing filters or updating search terms.
                </p>
              </div>
            )}
          </div>
          
        </div>
      </div>
    </>
  );
}
