import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { BLOG_POSTS, BUSINESS_INFO, findPageRecord } from '../data/siteData';

export function BlogArchivePage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [page, setPage] = useState(1);
  const perPage = 9;
  const pageRec = findPageRecord('blog');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title =
      pageRec?.metaTitle || `Edinburgh Moving Tips & Guides | ${BUSINESS_INFO.name}`;
  }, [pageRec]);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(BLOG_POSTS.map((b) => b.category)));
    return ['All', ...cats];
  }, []);

  const filtered = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchCat =
        selectedCategory === 'All' || post.category === selectedCategory;
      const q = search.trim().toLowerCase();
      const matchQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [search, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-700">
            <BookOpen className="h-3.5 w-3.5" />
            {BLOG_POSTS.length} Moving Guides &amp; Tips
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
            Citylink Movers <span className="text-red-600">Blog &amp; Advice</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-zinc-600">
            Practical relocation tips, Edinburgh parking &amp; tenement guides, piano care advice and commercial moving checklists from our crew.
          </p>
        </div>

        {/* Search & Category Filters */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search moving guides..."
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-4 text-sm text-zinc-900 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setPage(1);
                  }}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-red-200 hover:bg-red-50/60'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {paginated.map((post) => (
            <Link
              key={post.id}
              to={`/${post.slug}`}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl hover:shadow-red-900/5"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-zinc-100">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-red-600 shadow-sm">
                    {post.category}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-zinc-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-red-500" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-zinc-400" />
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="mt-2.5 line-clamp-2 text-lg font-bold text-zinc-900 group-hover:text-red-600 transition-colors">
                    {post.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-600">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-red-600">
                  <span>Read Full Article</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pNum = idx + 1;
              return (
                <button
                  key={pNum}
                  type="button"
                  onClick={() => {
                    setPage(pNum);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`h-9 min-w-9 rounded-xl px-3 text-xs font-bold transition-colors cursor-pointer ${
                    currentPage === pNum
                      ? 'bg-red-600 text-white'
                      : 'border border-zinc-200 bg-white text-zinc-700 hover:border-red-300'
                  }`}
                >
                  {pNum}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
