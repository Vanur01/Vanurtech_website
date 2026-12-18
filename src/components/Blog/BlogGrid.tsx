"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import Link from 'next/link';
import { CometCard } from '@/components/ui/comet-card';
import { blogApi, Blog, categoryApi, Category } from '@/api';
import blogDataJSON from '@/data/blogData';

export default function BlogGrid() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Initialize states directly from hardcoded data
  const [allBlogs] = useState<Blog[]>(blogDataJSON.result.blogs as Blog[]);

  const [categories] = useState<Category[]>(() => {
    const uniqueCategoriesMap = new Map();
    blogDataJSON.result.blogs.forEach(blog => {
      if (blog.category && typeof blog.category === 'object') {
        uniqueCategoriesMap.set(blog.category._id, blog.category);
      }
    });
    return Array.from(uniqueCategoriesMap.values());
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // No longer need useEffect for hardcoded data loading
  useEffect(() => {
    // Keeping this for any future side effects if needed
  }, []);

  /* Commented out API fetching logic
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError('');

      try {

        // Fetch categories
        const categoriesResponse = await categoryApi.getAllCategories({ limit: 100 });
        if (categoriesResponse.success && categoriesResponse.result && Array.isArray(categoriesResponse.result)) {
          const validCategories = categoriesResponse.result.filter(
            (cat): cat is Category => typeof cat === 'object' && cat !== null && 'name' in cat
          );
          setCategories(validCategories);
        }

        // Fetch all blogs
        const blogsResponse = await blogApi.getAllBlogs({
          page: 1,
          limit: 1000, // Fetch all blogs
        });

        if (blogsResponse.success) {
          setAllBlogs(blogsResponse.result.blogs);
        }
      } catch (err: any) {
        setError(err.message || 'Failed to fetch data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);
  */

  // Frontend filtering
  const filteredBlogs = selectedCategory === 'All'
    ? allBlogs
    : allBlogs.filter(blog => {
      const categoryId = typeof blog.category === 'string'
        ? blog.category
        : blog.category?._id;
      return categoryId === selectedCategory;
    });

  // Pagination
  const totalPages = Math.ceil(filteredBlogs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const blogs = filteredBlogs.slice(startIndex, endIndex);

  // Format date helper
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const stripHtml = (html: string) =>
    html.replace(/<[^>]*>?/gm, '');

  return (
    <div className="min-h-screen py-4 sm:py-6 md:py-8 px-4 sm:px-6 md:px-8" style={{ backgroundColor: '#0A0012' }}>
      <div className="max-w-7xl mx-auto">
        {/* Category Filter - Hidden */}

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="text-center py-20">
            <p className="text-red-400 text-lg">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {/* Blog Posts Grid */}
        {!isLoading && !error && (
          <>
            {blogs.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg">No blog posts found in this category.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 items-stretch">
                {blogs
                  .map((blog, index) => (
                    <motion.div
                      key={blog._id}
                      className="h-full"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <CometCard className="h-full [&>div]:h-full">
                        <Link href={`/blog/${blog.slug}`} className="block h-full">

                          <article className="flex h-full min-h-[28rem] sm:min-h-[30rem] flex-col rounded-2xl sm:rounded-3xl border border-purple-900/50 bg-linear-to-br from-purple-950/40 to-[#0A0012]/80 overflow-hidden hover:border-purple-500/70 hover:shadow-[0_0_32px_rgba(139,92,246,0.25)] transition-all duration-500 group cursor-pointer">
                            {/* Thumbnail — fixed height, cover crop for uniform cards */}
                            <div className="relative h-48 sm:h-52 shrink-0 overflow-hidden border-b border-purple-900/40 bg-linear-to-br from-[#1a0b2e] via-[#0d0020] to-[#0A0012]">
                              <img
                                src={`${blog.coverImage}?v=${encodeURIComponent(blog.updatedAt || blog.publishedAt)}`}
                                alt={blog.coverImageAlt || blog.title}
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                              />

                              <div className="absolute inset-0 bg-linear-to-t from-[#0A0012]/80 via-[#0A0012]/15 to-purple-900/10" />
                              <div className="absolute inset-0 ring-1 ring-inset ring-white/5" />
                              <div className="absolute inset-0 bg-purple-600/0 transition-colors duration-500 group-hover:bg-purple-600/10" />

                              <div className="absolute top-3 left-3 z-10">
                                <span className="px-3 py-1 rounded-full bg-purple-600/95 backdrop-blur-md text-white text-xs font-semibold tracking-wide shadow-lg">
                                  {typeof blog.category === 'string' ? blog.category : blog.category?.name || 'Uncategorized'}
                                </span>
                              </div>

                              <div className="absolute top-3 right-3 z-10">
                                <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-gray-200 text-xs font-medium">
                                  <Clock size={11} />
                                  {blog.readingTime} min
                                </span>
                              </div>
                            </div>

                            {/* Content — flex grow keeps footer aligned across cards */}
                            <div className="flex flex-1 flex-col p-4 sm:p-5">
                              <h3 className="text-base sm:text-lg font-bold text-white mb-2 line-clamp-2 min-h-[2.75rem] sm:min-h-[3.25rem] leading-snug group-hover:text-purple-200 transition-colors duration-300">
                                {blog.title}
                              </h3>
                              <p className="text-gray-400 text-sm mb-4 line-clamp-3 min-h-[3.75rem] leading-relaxed">
                                {stripHtml(blog.content).substring(0, 140)}...
                              </p>

                              <div className="flex flex-wrap gap-1.5 mb-4 min-h-[1.75rem]">
                                {blog.tags.slice(0, 3).map((tag) => (
                                  <span key={tag} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-purple-900/50 border border-purple-700/30 text-purple-300 text-xs">
                                    <Tag size={10} />
                                    {tag}
                                  </span>
                                ))}
                              </div>

                              <div className="mt-auto flex items-center justify-between text-gray-500 text-xs border-t border-purple-900/40 pt-3">
                                <span className="flex items-center gap-1.5">
                                  <Calendar size={13} />
                                  {formatDate(blog.publishedAt)}
                                </span>
                                <span className="flex items-center gap-1.5 text-purple-400 font-medium group-hover:gap-2.5 transition-all duration-300">
                                  Read more <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
                                </span>
                              </div>
                            </div>
                          </article>
                        </Link>
                      </CometCard>
                    </motion.div>
                  ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 sm:gap-4 mt-10 sm:mt-12 flex-wrap">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-4 sm:px-6 py-2 rounded-full bg-purple-900/20 text-white text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-900/40 transition-colors"
                >
                  Previous
                </button>
                <span className="text-gray-400 text-sm">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 sm:px-6 py-2 rounded-full bg-purple-900/20 text-white text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-900/40 transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
