// client/src/pages/BlogListing.jsx
// Browsable, searchable, filterable, paginated grid of all blog posts.

import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiSearch } from 'react-icons/fi';
import * as postService from '../services/postService';
import PostCard from '../components/PostCard';
import Loader from '../components/Loader';

const CATEGORIES = [
  'All',
  'Technology',
  'AI',
  'Programming',
  'Web Development',
  'Mobile Development',
  'Career',
  'Education',
  'General',
];

const SORTS = [
  { value: 'latest', label: 'Latest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'mostLiked', label: 'Most Liked' },
  { value: 'mostDiscussed', label: 'Most Discussed' },
];

const BlogListing = () => {
  const [params, setParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(params.get('search') || '');

  const category = params.get('category') || 'All';
  const sort = params.get('sort') || 'latest';

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await postService.getPosts({
          search: params.get('search') || undefined,
          category: category !== 'All' ? category : undefined,
          sort,
          page,
          limit: 9,
        });
        setPosts(data.posts);
        setPages(data.pages);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, page]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value && value !== 'All') next.set(key, value);
    else next.delete(key);
    setParams(next);
    setPage(1);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateParam('search', search);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <h1 className="comic-heading mb-8 text-3xl text-primary">All Blogs</h1>

      {/* Controls */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <form onSubmit={handleSearchSubmit} className="flex w-full max-w-md items-center gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posts..."
            className="w-full rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm focus:border-accent focus:outline-none"
          />
          <button type="submit" className="rounded-full bg-primary p-2.5 text-white">
            <FiSearch />
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={category}
            onChange={(e) => updateParam('category', e.target.value)}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm focus:border-accent focus:outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c} className="bg-secondary">
                {c}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => updateParam('sort', e.target.value)}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm focus:border-accent focus:outline-none"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value} className="bg-secondary">
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : posts.length === 0 ? (
        <p className="py-10 text-center text-webwhite/60">No posts found. Try a different search or filter.</p>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>

          {pages > 1 && (
            <div className="mt-10 flex justify-center gap-2">
              {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`h-9 w-9 rounded-full text-sm font-semibold ${
                    p === page ? 'bg-primary text-white' : 'bg-white/5 text-webwhite/70 hover:bg-white/10'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BlogListing;
