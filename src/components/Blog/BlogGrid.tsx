"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { Blog } from '@/api';
import blogDataJSON from '@/data/blogData';

function formatDate(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function BlogPostCard({ blog, index }: { blog: Blog; index: number }) {
  const categoryName =
    typeof blog.category === 'string'
      ? blog.category
      : blog.category?.name || 'Insights';

  const imageSrc = `${blog.coverImage}?v=${encodeURIComponent(blog.updatedAt || blog.publishedAt)}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-[#0c0014]/70 transition duration-300 hover:border-white/[0.12] hover:shadow-[0_8px_28px_rgba(0,0,0,0.35)]"
    >
      <Link href={`/blog/${blog.slug}`} className="flex h-full flex-col">
        <div className="relative h-40 w-full shrink-0 overflow-hidden sm:h-44 md:h-[11.5rem]">
          <img
            src={imageSrc}
            alt={blog.coverImageAlt || blog.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-[#0c0014]/90 to-transparent" />
        </div>

        <div className="flex flex-1 flex-col p-3.5 sm:p-4">
          <p className="mb-1.5 truncate text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-purple-300/75">
            {categoryName}
          </p>
          <h3 className="line-clamp-2 text-sm font-bold leading-snug text-white transition-colors group-hover:text-purple-100 sm:text-[0.9375rem]">
            {blog.title}
          </h3>

          <div className="mt-auto flex items-center justify-between gap-2 pt-3 text-[0.7rem] text-gray-500 sm:text-xs">
            <time dateTime={blog.publishedAt}>{formatDate(blog.publishedAt)}</time>
            <span className="flex shrink-0 items-center gap-0.5 font-medium text-purple-300/85">
              {blog.readingTime} min
              <ArrowUpRight
                size={12}
                className="opacity-70 transition group-hover:translate-x-px group-hover:-translate-y-px group-hover:opacity-100"
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default function BlogGrid() {
  const [selectedCategory] = useState('All');

  const [allBlogs] = useState<Blog[]>(blogDataJSON.result.blogs as Blog[]);

  const [isLoading] = useState(false);
  const [error] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const filteredBlogs = selectedCategory === 'All'
    ? allBlogs
    : allBlogs.filter(blog => {
      const categoryId = typeof blog.category === 'string'
        ? blog.category
        : blog.category?._id;
      return categoryId === selectedCategory;
    });

  const totalPages = Math.ceil(filteredBlogs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const blogs = filteredBlogs.slice(startIndex, startIndex + itemsPerPage);

  return (
    <section
      className="px-4 pb-12 pt-4 sm:px-6 md:px-8"
      style={{ backgroundColor: '#0A0012' }}
      aria-label="Blog articles"
    >
      <div className="mx-auto max-w-7xl">
        {isLoading && (
          <div className="flex justify-center items-center py-16">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-purple-500/60" />
          </div>
        )}

        {error && !isLoading && (
          <div className="text-center py-16">
            <p className="text-red-400">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-base btn-primary mt-4 rounded-full bg-purple-600 px-5 py-2 text-sm text-white hover:bg-purple-500"
            >
              Retry
            </button>
          </div>
        )}

        {!isLoading && !error && (
          <>
            {blogs.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-gray-400">No blog posts found in this category.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-5">
                {blogs.map((blog, index) => (
                  <BlogPostCard key={blog._id} blog={blog} index={index} />
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <nav
                className="mt-8 flex flex-wrap items-center justify-center gap-3"
                aria-label="Blog pagination"
              >
                <button
                  type="button"
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="btn-base min-h-9 rounded-lg border border-white/10 bg-white/[0.03] px-4 text-xs text-white disabled:cursor-not-allowed disabled:opacity-40 hover:border-white/20 hover:bg-white/[0.06] sm:text-sm"
                >
                  Previous
                </button>
                <span className="px-2 text-xs tabular-nums text-gray-500 sm:text-sm">
                  {currentPage} <span className="text-gray-600">/</span> {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="btn-base min-h-9 rounded-lg border border-white/10 bg-white/[0.03] px-4 text-xs text-white disabled:cursor-not-allowed disabled:opacity-40 hover:border-white/20 hover:bg-white/[0.06] sm:text-sm"
                >
                  Next
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </section>
  );
}