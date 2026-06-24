// client/src/pages/CreateBlog.jsx
// "Broadcast to the Spider-Verse" — form for creating a new blog post.

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import * as postService from '../services/postService';

const CATEGORIES = [
  'Technology',
  'AI',
  'Programming',
  'Web Development',
  'Mobile Development',
  'Career',
  'Education',
  'General',
];

const CreateBlog = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    content: '',
    category: 'General',
    coverImage: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      return toast.error('Title and content are required');
    }
    setLoading(true);
    try {
      const post = await postService.createPost(form);
      toast.success('Your story is live across the multiverse! 🕸️');
      navigate(`/blog/${post.slug}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="comic-heading text-3xl text-primary">Broadcast to the Spider-Verse</h1>
        <p className="mt-2 text-webwhite/60">Share your story with the entire community.</p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
          <div>
            <label className="mb-1 block text-sm font-semibold text-webwhite/80">Title</label>
            <input
              type="text"
              name="title"
              required
              maxLength={150}
              value={form.title}
              onChange={handleChange}
              placeholder="Give your story a great title"
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-webwhite/80">Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm focus:border-accent focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c} className="bg-secondary">
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-webwhite/80">
              Cover Image URL <span className="text-webwhite/40">(optional)</span>
            </label>
            <input
              type="url"
              name="coverImage"
              value={form.coverImage}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-webwhite/80">Content</label>
            <textarea
              name="content"
              required
              rows={12}
              value={form.content}
              onChange={handleChange}
              placeholder="Tell your story..."
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm focus:border-accent focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 rounded-full bg-primary py-3 font-bold text-white shadow-glass transition-transform hover:scale-[1.02] disabled:opacity-50"
          >
            {loading ? 'Launching...' : 'Launch Across Dimensions'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default CreateBlog;
