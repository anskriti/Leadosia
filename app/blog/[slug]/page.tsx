import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Clock,
  Calendar,
  Share2,
  Linkedin,
  Twitter,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const posts = await DataService.getBlogPosts(false);
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const post = await DataService.getBlogPostBySlug(params.slug, false);
  if (!post) return { title: 'Post Not Found | leadosia' };

  return {
    title: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,
  };
}

export default async function BlogPostDetailPage({ params }: BlogPostPageProps) {
  const post = await DataService.getBlogPostBySlug(params.slug, false);
  if (!post) notFound();

  const allPosts = await DataService.getBlogPosts(false);
  const relatedPosts = allPosts.filter((p) => p.slug !== post.slug);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      <div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Insights Journal</span>
        </Link>
      </div>

      {/* Post Header */}
      <div className="space-y-4">
        <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
          {post.category}
        </span>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-navy-900 tracking-tight leading-tight">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-slate-200 text-xs text-slate-500">
          {post.author?.name ? (
            <div className="flex items-center gap-3">
              {post.author.avatar && (
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-10 h-10 rounded-full object-cover shadow-sm"
                />
              )}
              <div>
                <div className="font-bold text-slate-900">{post.author.name}</div>
                {post.author.role && <div className="text-slate-400">{post.author.role}</div>}
              </div>
            </div>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-400" />
              <span>{post.readTime}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span>Published {post.publishDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Cover Image */}
      <div className="rounded-3xl overflow-hidden shadow-soft-md h-72 sm:h-96">
        <img
          src={post.featuredImage}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Body */}
      <div className="prose prose-slate max-w-none text-slate-800 text-sm sm:text-base leading-relaxed space-y-6">
        <div className="whitespace-pre-line">{post.content.trim()}</div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200">
        {post.tags.map((tag, i) => (
          <span
            key={i}
            className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Inline Lead Magnet Card: Growth Audit */}
      <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-850 text-white rounded-3xl p-8 border border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 text-center sm:text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600/30 text-blue-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Free Operational Tool
          </span>
          <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
            Score Your Own Customer Acquisition Engine
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md">
            Take our 3-minute self-serve diagnostic to score your CAC, creative velocity, and lead scoring.
          </p>
        </div>
        <Link
          href="/growth-audit"
          className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-xs text-white shadow-md flex-shrink-0 transition-all flex items-center gap-2"
        >
          <span>Take Free Audit</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="pt-8 space-y-6">
          <h3 className="text-xl font-bold font-heading text-navy-900">
            Continue Reading
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.id}
                href={`/blog/${rel.slug}`}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-soft-sm hover:shadow-soft-md hover:border-blue-300 transition-all block group"
              >
                <span className="text-xs font-bold text-blue-600 uppercase">
                  {rel.category}
                </span>
                <h4 className="font-heading font-bold text-base text-slate-900 group-hover:text-blue-600 transition-colors mt-1 mb-2">
                  {rel.title}
                </h4>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {rel.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
