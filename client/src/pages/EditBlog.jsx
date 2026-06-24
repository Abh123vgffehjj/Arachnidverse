// client/src/pages/EditBlog.jsx
// Allows the post owner (or admin) to edit an existing blog post.
// Fetches the post by ID and pre-fills the form.

import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import * as postService from '../services/postService';
import Loader from '../components/Loader';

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

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await postService.getPostById(id);
        setForm({
          title: data.title,
          content: data.content,
          category: data.category,
          coverImage: data.coverImage,
        });
      } catch (err) {
        toast.error(err.message || 'Could not load post for editing');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await postService.updatePost(id, form);
      toast.success('Post updated successfully');
      navigate(`/blog/${updated.slug}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader fullScreen />;
  if (!form) return <p className="py-20 text-center">Unable to load this post.</p>;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="comic-heading text-3xl text-primary">Edit Your Story</h1>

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
              Cover Image URL
            </label>
            <input
              type="url"
              name="coverImage"
              value={form.coverImage}
              onChange={handleChange}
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
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm focus:border-accent focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="mt-2 rounded-full bg-primary py-3 font-bold text-white shadow-glass transition-transform hover:scale-[1.02] disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default EditBlog;
