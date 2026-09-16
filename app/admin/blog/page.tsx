'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FileText,
  Plus,
  Sparkles,
  Edit3,
  Trash2,
  Clock,
  ExternalLink,
  CheckCircle2,
  Calendar,
  Eye,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { BlogPost } from '@/types/cms';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';

export default function AdminBlogPage() {
  const { adminUser } = useAdminAuth();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // AI Outline Modal
  const [showAiModal, setShowAiModal] = useState(false);
  const [topicPrompt, setTopicPrompt] = useState('');
  const [generatedOutline, setGeneratedOutline] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  // Editor Modal
  const [showEditorModal, setShowEditorModal] = useState(false);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('Growth Marketing');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [featuredImage, setFeaturedImage] = useState('/images/blog/growth.jpg');
  const [readTime, setReadTime] = useState('5 min read');
  const [tags, setTags] = useState('CAC, Lead Generation, Paid Ads');
  const [status, setStatus] = useState<'draft' | 'published' | 'scheduled'>('draft');
  const [publishDate, setPublishDate] = useState(new Date().toISOString().split('T')[0]);
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [focusKeyword, setFocusKeyword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPosts() {
    setIsLoading(true);
    try {
      const data = await DataService.getBlogPosts(true);
      setPosts(data);
    } catch (err) {
      console.error('Failed to load blog posts:', err);
    } finally {
      setIsLoading(false);
    }
  }

  const handleOpenNewDraft = (prefillContent?: string) => {
    setEditingPostId(null);
    setTitle('');
    setSlug('');
    setCategory('Growth Marketing');
    setExcerpt('');
    setContent(prefillContent || '');
    setFeaturedImage('/images/blog/growth.jpg');
    setReadTime('5 min read');
    setTags('CAC, Qualification, Marketing');
    setStatus('draft');
    setPublishDate(new Date().toISOString().split('T')[0]);
    setMetaTitle('');
    setMetaDescription('');
    setFocusKeyword('');
    setFormError(null);
    setShowEditorModal(true);
  };

  const handleOpenEdit = (post: BlogPost) => {
    setEditingPostId(post.id);
    setTitle(post.title);
    setSlug(post.slug);
    setCategory(post.category);
    setExcerpt(post.excerpt);
    setContent(post.content);
    setFeaturedImage(post.featuredImage || '/images/blog/growth.jpg');
    setReadTime(post.readTime || '5 min read');
    setTags((post.tags || []).join(', '));
    setStatus(post.status);
    setPublishDate(post.publishDate || new Date().toISOString().split('T')[0]);
    setMetaTitle(post.seo?.metaTitle || '');
    setMetaDescription(post.seo?.metaDescription || '');
    setFocusKeyword(post.seo?.focusKeyword || '');
    setFormError(null);
    setShowEditorModal(true);
  };

  const generateSlugFromTitle = (val: string) => {
    setTitle(val);
    if (!editingPostId) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/--+/g, '-')
          .trim()
      );
    }
  };

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !slug.trim()) return;

    setIsSubmitting(true);
    setFormError(null);

    const authorName = adminUser?.name || 'Leadosia Editorial Team';
    const tagArray = tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const postPayload = {
      title: title.trim(),
      slug: slug.trim(),
      category: category.trim(),
      excerpt: excerpt.trim() || title.trim(),
      content: content.trim() || excerpt.trim(),
      featuredImage: featuredImage.trim(),
      readTime: readTime.trim(),
      tags: tagArray,
      status,
      publishDate,
      author: {
        name: authorName,
        role: adminUser?.role ? `${adminUser.role.toUpperCase()} Contributor` : 'Performance Strategist',
        avatar: adminUser?.avatar || '/images/team/editorial.jpg',
      },
      seo: {
        metaTitle: metaTitle.trim() || title.trim(),
        metaDescription: metaDescription.trim() || excerpt.trim(),
        focusKeyword: focusKeyword.trim() || category.trim(),
      },
    };

    try {
      if (editingPostId) {
        await DataService.updateBlogPost(editingPostId, postPayload);
      } else {
        await DataService.createBlogPost(postPayload);
      }
      setShowEditorModal(false);
      await loadPosts();
    } catch (err: any) {
      console.error('Failed to save blog post:', err);
      setFormError(err?.message || 'Failed to save post. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeletePost = async (id: string, postTitle: string) => {
    if (!confirm(`Are you sure you want to permanently delete "${postTitle}"?`)) return;
    try {
      await DataService.deleteBlogPost(id);
      await loadPosts();
    } catch (err: any) {
      alert(`Could not delete post: ${err?.message || 'Unknown error'}`);
    }
  };

  const handleGenerateOutline = () => {
    if (!topicPrompt) return;
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedOutline([
        `1. The Unit Economics Crisis in Modern ${topicPrompt}`,
        `2. Why Traditional Single-Field Leads Destroy Sales Productivity`,
        `3. The 0–100 Intent Scoring Solution: Budget & Catchment Verification`,
        `4. Server-Side Meta CAPI & Google Offline Signal Postbacks`,
        `5. Case Benchmark: Halving CAC in 45 Days`,
      ]);
      setIsGenerating(false);
    }, 900);
  };

  const handleApplyOutline = () => {
    const outlineText = `# ${topicPrompt || 'New Strategic Essay'}\n\n` + generatedOutline.join('\n\n');
    setShowAiModal(false);
    handleOpenNewDraft(outlineText);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
            Blog & Thought Leadership Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Draft, publish, and schedule strategic acquisition essays with AI Outline Assistance.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAiModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-50 text-purple-700 border border-purple-200 text-xs font-bold hover:bg-purple-100 transition-colors shadow-soft-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Outline Assistant</span>
          </button>
          <button
            onClick={() => handleOpenNewDraft()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-sm transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Post Draft</span>
          </button>
        </div>
      </div>

      {/* Posts Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-soft-sm overflow-hidden">
        {posts.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1">No articles or essays created yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mb-5">
              Draft your first strategic acquisition essay or thought leadership piece to publish on the public blog.
            </p>
            <button
              onClick={() => handleOpenNewDraft()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-sm transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Post Draft</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                  <th className="py-3.5 px-4">Title & Slug</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Author</th>
                  <th className="py-3.5 px-4">Read Time</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Published</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {posts.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 max-w-sm">
                      <div className="font-bold text-slate-900 line-clamp-1">{p.title}</div>
                      <div className="text-[10px] text-slate-400 font-mono">/blog/{p.slug}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-bold text-[10px]">
                        {p.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-800">
                      {p.author?.name || 'Editorial Team'}
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">
                      {p.readTime}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] uppercase ${
                          p.status === 'published'
                            ? 'bg-emerald-50 text-emerald-700'
                            : p.status === 'scheduled'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 font-mono text-[11px]">
                      {p.publishDate}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {p.status === 'published' && (
                          <Link
                            href={`/blog/${p.slug}`}
                            target="_blank"
                            className="p-1 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                            title="Preview on public blog"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                        )}
                        <button
                          onClick={() => handleOpenEdit(p)}
                          className="p-1 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                          title="Edit Post"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeletePost(p.id, p.title)}
                          className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete Post"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Editor Modal */}
      {showEditorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 overflow-y-auto animate-in fade-in">
          <div className="w-full max-w-2xl bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4 my-8 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold font-heading text-slate-900">
              {editingPostId ? 'Edit Blog Article' : 'Draft New Blog Article'}
            </h3>

            {formError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700">
                {formError}
              </div>
            )}

            <form onSubmit={handleSavePost} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Article Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => generateSlugFromTitle(e.target.value)}
                  placeholder="e.g. The 0–100 Intent Scoring Matrix"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Slug (URL Path)
                  </label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="intent-scoring-matrix"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="e.g. Growth Marketing"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  >
                    <option value="draft">Draft (Private)</option>
                    <option value="published">Published (Public)</option>
                    <option value="scheduled">Scheduled</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Publish Date
                  </label>
                  <input
                    type="date"
                    value={publishDate}
                    onChange={(e) => setPublishDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Read Time
                  </label>
                  <input
                    type="text"
                    value={readTime}
                    onChange={(e) => setReadTime(e.target.value)}
                    placeholder="5 min read"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Excerpt / Executive Summary
                </label>
                <textarea
                  rows={2}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="A concise thesis of the article shown on cards and previews..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Full Content (Markdown / Text)
                </label>
                <textarea
                  rows={8}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Full essay body content..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="Growth, CAC, Real Estate"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Featured Image URL
                  </label>
                  <input
                    type="text"
                    value={featuredImage}
                    onChange={(e) => setFeaturedImage(e.target.value)}
                    placeholder="https://... or /images/blog/..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
                  />
                </div>
              </div>

              {/* SEO Block */}
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
                <div className="text-[11px] font-bold text-slate-700">SEO & Metadata Configuration</div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-0.5">SEO Meta Title</label>
                    <input
                      type="text"
                      value={metaTitle}
                      onChange={(e) => setMetaTitle(e.target.value)}
                      placeholder={title || 'Leave blank to use article title'}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 mb-0.5">Focus Keyword</label>
                    <input
                      type="text"
                      value={focusKeyword}
                      onChange={(e) => setFocusKeyword(e.target.value)}
                      placeholder="e.g. CAC optimization"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 mb-0.5">SEO Meta Description</label>
                  <input
                    type="text"
                    value={metaDescription}
                    onChange={(e) => setMetaDescription(e.target.value)}
                    placeholder={excerpt || 'Search engine summary snippet...'}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEditorModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-sm disabled:opacity-50"
                >
                  {isSubmitting ? 'Saving...' : editingPostId ? 'Update Post' : status === 'published' ? 'Publish Now' : 'Save Draft'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* AI Outline Assistant Modal */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-2 text-purple-700 font-bold text-sm">
              <Sparkles className="w-4 h-4" />
              <span>AI Thought Leadership Outline Generator</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Enter Topic, Industry, or Pain Point
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={topicPrompt}
                  onChange={(e) => setTopicPrompt(e.target.value)}
                  placeholder="e.g. Real Estate Lead Generation in Q4"
                  className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-purple-500"
                />
                <button
                  type="button"
                  onClick={handleGenerateOutline}
                  disabled={isGenerating}
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-sm transition-all"
                >
                  {isGenerating ? 'Drafting...' : 'Generate'}
                </button>
              </div>
            </div>

            {generatedOutline.length > 0 && (
              <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-2 text-xs text-purple-950">
                <div className="font-bold">Generated Essay Outline:</div>
                {generatedOutline.map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowAiModal(false);
                  setGeneratedOutline([]);
                  setTopicPrompt('');
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
              >
                Close
              </button>
              {generatedOutline.length > 0 && (
                <button
                  type="button"
                  onClick={handleApplyOutline}
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-sm transition-all"
                >
                  Use Outline in New Draft
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

