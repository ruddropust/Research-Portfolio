import React, { useState, useMemo } from 'react';
import { publicationsData } from '../data/mockData';
import PubCard from '../components/PubCard';
import SEO from '../components/SEO';
import { Search, Filter, BookOpen } from 'lucide-react';

export default function Publications() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filterOptions = ['All', 'Journal', 'Conference', 'Preprint'];

  const filteredPublications = useMemo(() => {
    return publicationsData.filter((pub) => {
      // 1. Filter by category type
      const matchesFilter = selectedFilter === 'All' || pub.type === selectedFilter;

      // 2. Filter by search query (title, authors, venue)
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        pub.title.toLowerCase().includes(query) ||
        pub.authors.toLowerCase().includes(query) ||
        pub.venue.toLowerCase().includes(query) ||
        pub.year.toString().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [searchQuery, selectedFilter]);

  return (
    <>
      <SEO title="Publications" description="Peer-reviewed journals, conference papers, and preprints on Healthcare AI, Computer Vision, and Deep Learning." />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left">
        {/* Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold font-serif text-slate-950 dark:text-white">
            Publications
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            A chronological list of peer-reviewed articles, conference proceedings, and preprints.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-between">
          {/* Search bar */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by title, authors, venue, or year..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-350 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 text-slate-850 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-600 dark:focus:ring-secondary-500 text-sm"
            />
          </div>

          {/* Filter button list */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <div className="flex items-center text-xs text-slate-400 font-bold mr-2 uppercase tracking-wider gap-1">
              <Filter className="h-3.5 w-3.5" /> Filter:
            </div>
            {filterOptions.map((option) => (
              <button
                key={option}
                onClick={() => setSelectedFilter(option)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  selectedFilter === option
                    ? 'bg-primary-700 border-primary-700 text-white dark:bg-secondary-600 dark:border-secondary-650'
                    : 'bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {option === 'All' ? 'All Types' : `${option}s`}
              </button>
            ))}
          </div>
        </div>

        {/* Publications List */}
        <div className="space-y-6">
          {filteredPublications.length > 0 ? (
            filteredPublications.map((pub) => <PubCard key={pub.id} pub={pub} />)
          ) : (
            <div className="text-center py-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
              <BookOpen className="h-10 w-10 text-slate-300 dark:text-slate-705 mx-auto mb-3" />
              <h3 className="text-md font-bold text-slate-800 dark:text-slate-200">No Publications Found</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                No items match your search criteria. Try modifying your search query or switching categories.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
