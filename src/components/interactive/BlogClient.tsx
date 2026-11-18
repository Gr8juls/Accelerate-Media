"use client";

import React, { useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import { BLOG_POSTS, BlogPost } from "@/data/blogInsights";
import { Clock, User, ArrowRight, Search, CheckCircle2, X } from "lucide-react";

const CATEGORIES = [
  "All",
  "Advertising",
  "Consumer Trends",
  "Marketing",
  "Rwanda Business",
  "Digital Media",
] as const;

function BlogClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (!activeArticle) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeArticle]);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.summary.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-12">
      {/* Controls Bar: Category Pills + Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex flex-wrap md:flex-nowrap items-center gap-2 md:overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? "bg-[#FF004F] text-white shadow-md shadow-[#FF004F]/25"
                  : "bg-[#0E1526] border border-[#232F46] text-slate-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search insights & articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#0E1526] border border-[#232F46] text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-[#FF004F] transition-colors"
          />
        </div>
      </div>

      {/* Featured Post (If first in list and no search active) */}
      {!searchQuery && selectedCategory === "All" && filteredPosts.length > 0 && (
        <div className="rounded-2xl bg-gradient-to-r from-[#121A2E] via-[#0E1526] to-[#0A0F1C] border border-[#2B3A54] p-5 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl space-y-4 relative z-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[#FF004F]/20 text-[#FF004F] border border-[#FF004F]/40 text-xs font-bold uppercase tracking-wider">
                Featured Editorial
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {filteredPosts[0].publishedDate}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading leading-tight">
              {filteredPosts[0].title}
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed">
              {filteredPosts[0].summary}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#FF004F]" />
                <span>{filteredPosts[0].author.name} ({filteredPosts[0].author.role})</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span>{filteredPosts[0].readTimeMin} min read</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setActiveArticle(filteredPosts[0])}
                className="px-6 py-3 bg-[#FF004F] hover:bg-[#E60046] text-white text-xs font-bold rounded-xl shadow-lg shadow-[#FF004F]/30 transition-colors flex items-center gap-2"
              >
                <span>Read Full Analysis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="rounded-2xl bg-[#0D1424] border border-[#232F46] hover:border-[#FF004F]/50 transition-colors p-5 sm:p-6 flex flex-col justify-between space-y-5 group shadow-xl"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-[#141E32] text-slate-300 border border-[#2B3A54] font-medium">
                  {post.category}
                </span>
                <span className="text-slate-500 font-mono text-[11px]">
                  {post.publishedDate}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white font-heading group-hover:text-[#FF004F] transition-colors leading-snug">
                {post.title}
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                {post.summary}
              </p>

              {/* Key Takeaways Box */}
              <div className="p-3.5 rounded-xl bg-[#080C16] border border-[#1E273D] space-y-1.5">
                <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                  Key Insight:
                </div>
                <div className="text-xs text-slate-400 leading-relaxed flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{post.keyTakeaways[0]}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1E273D] flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono">{post.readTimeMin} min read</span>
              <button
                onClick={() => setActiveArticle(post)}
                className="text-[#FF004F] font-bold hover:underline flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
              >
                <span>Read article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-16 text-slate-400 text-sm">
          No articles match your current filter. Try adjusting your search query.
        </div>
      )}

      {/* Full Article Reading Modal (Portaled to document.body) */}
      {activeArticle &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeArticle.title}
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 animate-fadeIn"
          >
          <div
            className="relative w-full max-w-3xl max-h-[90dvh] flex flex-col bg-[#0D1424] border border-[#2B3A54] rounded-2xl shadow-2xl overflow-hidden text-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#090D18] border-b border-[#1E273D] px-4 py-4 sm:p-6 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded bg-[#FF004F]/20 text-[#FF004F] text-xs font-bold">
                  {activeArticle.category}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {activeArticle.publishedDate}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close Article"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#1E273D] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-4 sm:p-8 flex-1 min-h-0 overflow-y-auto space-y-6">
              <div>
                <h2 className="text-xl sm:text-3xl font-extrabold text-white font-heading leading-tight">
                  {activeArticle.title}
                </h2>
                <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-3 text-xs text-slate-400 pb-4 border-b border-[#1E273D]">
                  <span>
                    By {activeArticle.author.name} • {activeArticle.author.role}
                  </span>
                  <span className="hidden sm:inline">•</span>
                  <span>{activeArticle.readTimeMin} min read</span>
                </div>
              </div>

              {/* Key Takeaways */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#080C16] border border-[#1E273D] space-y-2">
                <div className="text-xs font-bold text-white uppercase tracking-wider">
                  Executive Summary &amp; Takeaways
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  {activeArticle.keyTakeaways.map((takeaway, tIdx) => (
                    <li key={tIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Article Paragraphs */}
              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                {activeArticle.content.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-[#090D18] border-t border-[#1E273D] px-4 py-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <span className="text-xs text-slate-400">
                Accelerate Media Rwanda Research &amp; Insights
              </span>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2 rounded-lg bg-[#1E273D] text-white text-xs font-bold hover:bg-[#253350] transition-colors ml-auto"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}

export default React.memo(BlogClient);
