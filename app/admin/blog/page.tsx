'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FileText,
  Plus,
  Sparkles,
  Edit,
  Trash2,
  Clock,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { BlogPost } from '@/types/cms';

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [showAiModal, setShowAiModal] = useState(false);
  const [topicPrompt, setTopicPrompt] = useState('');
  const [generatedOutline, setGeneratedOutline] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    async function load() {
      const data = await DataService.getBlogPosts();
      setPosts(data);
    }
    load();
  }, []);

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
            onClick={() => alert('New post draft created. You can edit content directly.')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-sm transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Post Draft</span>
          </button>
        </div>
      </div>

      {/* Posts Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-soft-sm overflow-hidden">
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
                    {p.author.name}
                  </td>
                  <td className="py-3.5 px-4 text-slate-500">
                    {p.readTime}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px] uppercase">
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-500 font-mono text-[11px]">
                    {p.publishDate}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <Link
                      href={`/blog/${p.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800"
                    >
                      <span>Preview</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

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

            <div className="flex items-center justify-end gap-2 pt-2">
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
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
