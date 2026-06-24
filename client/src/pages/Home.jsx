// client/src/pages/Home.jsx
// Landing page: hero section, "Spider Sense Trending" posts, category
// shortcuts, latest posts, and popular authors.

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import * as postService from '../services/postService';
import PostCard from '../components/PostCard';
import Loader from '../components/Loader';
import WebBackground from '../components/WebBackground';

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

const Home = () => {
  const [trending, setTrending] = useState([]);
  const [latest, setLatest] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [trendingData, latestData] = await Promise.all([
          postService.getTrendingPosts(6),
          postService.getPosts({ limit: 6, sort: 'latest' }),
        ]);
        setTrending(trendingData);
        setLatest(latestData.posts);

        // Derive a simple "popular authors" list from latest posts (unique authors)
        const seen = new Map();
        latestData.posts.forEach((p) => {
          if (p.author && !seen.has(p.author._id)) seen.set(p.author._id, p.author);
        });
        setAuthors([...seen.values()].slice(0, 5));
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 py-20 text-center">
        <WebBackground />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 mx-auto max-w-3xl px-4"
        >
          <h1 className="comic-heading text-4xl leading-tight text-webwhite sm:text-6xl">
            Share Your Stories <span className="text-primary">Across the</span>{' '}
            <span className="text-accent">Multiverse</span>
          </h1>
          <p className="mt-4 text-lg text-webwhite/70">Create • Publish • Connect</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/create"
              className="rounded-full bg-primary px-6 py-3 font-bold text-white shadow-glass transition-transform hover:scale-105"
            >
              Start Writing
            </Link>
            <Link
              to="/blogs"
              className="rounded-full border border-white/20 px-6 py-3 font-semibold text-webwhite hover:border-accent hover:text-accent"
            >
              Explore Blogs
            </Link>
          </div>
        </motion.div>
      </section>

      {loading ? (
        <Loader fullScreen />
      ) : (
        <>
          {/* Trending */}
          <section className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
            <h2 className="comic-heading mb-6 text-2xl text-accent">🕸 Spider Sense Trending</h2>
            {trending.length === 0 ? (
              <p className="text-webwhite/60">No trending posts yet — be the first to post!</p>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {trending.map((post) => (
                  <PostCard key={post._id} post={post} />
                ))}
              </div>
            )}
          </section>

          {/* Categories */}
          <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
            <h2 className="comic-heading mb-6 text-2xl text-webwhite">Browse Categories</h2>
            <div className="flex flex-wrap gap-3">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat}
                  to={`/blogs?category=${encodeURIComponent(cat)}`}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-webwhite/80 transition-colors hover:border-primary hover:text-primary"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </section>

          {/* Latest posts */}
          <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="comic-heading text-2xl text-webwhite">Latest Posts</h2>
              <Link to="/blogs" className="text-sm font-semibold text-accent hover:underline">
                View all →
              </Link>
            </div>
            {latest.length === 0 ? (
              <p className="text-webwhite/60">No posts yet. Start the conversation!</p>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {latest.map((post) => (
                  <PostCard key={post._id} post={post} />
                ))}
              </div>
            )}
          </section>

          {/* Popular authors */}
          {authors.length > 0 && (
            <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
              <h2 className="comic-heading mb-6 text-2xl text-webwhite">Popular Authors</h2>
              <div className="flex flex-wrap gap-6">
                {authors.map((author) => (
                  <div key={author._id} className="glass-card flex items-center gap-3 px-4 py-3">
                    <img src={author.avatar} alt={author.name} className="h-10 w-10 rounded-full" />
                    <span className="font-semibold">{author.name}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
};

export default Home;
