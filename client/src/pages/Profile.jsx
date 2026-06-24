// client/src/pages/Profile.jsx
// User profile page: avatar, bio, stats, and tabs for My Posts, My Comments,
// and Saved Posts. Also supports inline profile editing and password change.

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FiEdit2 } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import * as authService from '../services/authService';
import * as postService from '../services/postService';
import * as commentService from '../services/commentService';
import { timeAgo } from '../utils/timeAgo';
import PostCard from '../components/PostCard';
import Loader from '../components/Loader';

const TABS = ['My Posts', 'My Comments', 'Saved Posts'];

const Profile = () => {
  const { user, refreshProfile, setUser } = useAuth();
  const [activeTab, setActiveTab] = useState('My Posts');
  const [myPosts, setMyPosts] = useState([]);
  const [savedPosts, setSavedPosts] = useState([]);
  const [myComments, setMyComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: user?.name || '', bio: user?.bio || '' });

  useEffect(() => {
    const load = async () => {
      try {
        const profile = await refreshProfile();
        const allPosts = await postService.getPosts({ limit: 100 });
        const mine = allPosts.posts.filter((p) => p.author?._id === user._id);
        setMyPosts(mine);

        const bookmarkIds = (profile.bookmarks || []).map((b) => (typeof b === 'string' ? b : b._id));
        setSavedPosts(allPosts.posts.filter((p) => bookmarkIds.includes(p._id)));

        const comments = await commentService.getMyComments();
        setMyComments(comments);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };
    if (user) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?._id]);

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const updated = await authService.updateProfile(editForm);
      setUser((prev) => ({ ...prev, ...updated }));
      toast.success('Profile updated');
      setEditing(false);
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (!user) return <Loader fullScreen />;

  const stats = user.stats || {};

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 lg:px-8">
      {/* Profile header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card comic-panel flex flex-col items-center gap-6 p-8 sm:flex-row"
      >
        <img src={user.avatar} alt={user.name} className="h-24 w-24 rounded-full border-4 border-accent" />
        <div className="flex-1 text-center sm:text-left">
          {editing ? (
            <form onSubmit={handleEditSubmit} className="flex flex-col gap-2">
              <input
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm focus:border-accent focus:outline-none"
              />
              <textarea
                value={editForm.bio}
                onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                rows={2}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm focus:border-accent focus:outline-none"
              />
              <div className="flex gap-2">
                <button type="submit" className="rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-white">
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="rounded-full border border-white/20 px-4 py-1.5 text-xs"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <h1 className="comic-heading text-2xl text-webwhite">{user.name}</h1>
                <button onClick={() => setEditing(true)} className="text-webwhite/50 hover:text-accent">
                  <FiEdit2 />
                </button>
              </div>
              <p className="text-sm text-webwhite/50">{user.email}</p>
              <p className="mt-2 text-webwhite/80">{user.bio}</p>
              <p className="mt-2 text-xs text-webwhite/40">
                Joined {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
          {[
            { label: 'Posts', value: stats.totalPosts ?? myPosts.length },
            { label: 'Comments', value: stats.totalComments ?? 0 },
            { label: 'Likes Received', value: stats.totalLikesReceived ?? 0 },
            { label: 'Bookmarks', value: stats.totalBookmarks ?? savedPosts.length },
          ].map((s) => (
            <div key={s.label} className="rounded-lg bg-white/5 px-3 py-2">
              <p className="comic-heading text-xl text-accent">{s.value}</p>
              <p className="text-xs text-webwhite/60">{s.label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="mt-10 flex gap-2 border-b border-white/10">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 text-sm font-semibold transition-colors ${
              activeTab === tab
                ? 'border-b-2 border-primary text-primary'
                : 'text-webwhite/60 hover:text-webwhite'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {loading ? (
          <Loader />
        ) : activeTab === 'My Posts' ? (
          myPosts.length === 0 ? (
            <p className="text-webwhite/60">You haven't published any posts yet.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {myPosts.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          )
        ) : activeTab === 'My Comments' ? (
          myComments.length === 0 ? (
            <p className="text-webwhite/60">You haven't written any comments yet.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {myComments.map((c) => (
                <Link
                  key={c._id}
                  to={c.postId ? `/blog/${c.postId.slug}` : '#'}
                  className="glass-card block p-4 hover:bg-white/10"
                >
                  <p className="text-sm text-webwhite/90">{c.text}</p>
                  <p className="mt-2 text-xs text-webwhite/50">
                    On <span className="text-accent">{c.postId?.title}</span> · {timeAgo(c.createdAt)}
                  </p>
                </Link>
              ))}
            </div>
          )
        ) : (
          savedPosts.length === 0 ? (
            <p className="text-webwhite/60">No saved posts yet. Bookmark a post to see it here.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {savedPosts.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Profile;
