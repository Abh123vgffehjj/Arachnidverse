// client/src/pages/AdminDashboard.jsx
// Full admin dashboard: overview stats, and management tables for users,
// posts, and comments (delete any post/comment, ban/unban users).

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiTrash2, FiSlash, FiCheckCircle } from 'react-icons/fi';
import * as adminService from '../services/adminService';
import { timeAgo } from '../utils/timeAgo';
import Loader from '../components/Loader';

const TABS = ['Overview', 'Users', 'Posts', 'Comments'];

const StatCard = ({ label, value }) => (
  <div className="glass-card p-5 text-center">
    <p className="comic-heading text-3xl text-accent">{value}</p>
    <p className="mt-1 text-sm text-webwhite/60">{label}</p>
  </div>
);

const AdminDashboard = () => {
  const [tab, setTab] = useState('Overview');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [statsData, usersData, postsData, commentsData] = await Promise.all([
        adminService.getDashboardStats(),
        adminService.getAllUsers(),
        adminService.getAllPostsAdmin(),
        adminService.getAllCommentsAdmin(),
      ]);
      setStats(statsData);
      setUsers(usersData);
      setPosts(postsData);
      setComments(commentsData);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleDeletePost = async (id) => {
    if (!window.confirm('Delete this post permanently?')) return;
    try {
      await adminService.adminDeletePost(id);
      setPosts((prev) => prev.filter((p) => p._id !== id));
      toast.success('Post deleted');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDeleteComment = async (id) => {
    if (!window.confirm('Delete this comment permanently?')) return;
    try {
      await adminService.adminDeleteComment(id);
      setComments((prev) => prev.filter((c) => c._id !== id));
      toast.success('Comment deleted');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleToggleBan = async (id) => {
    try {
      const data = await adminService.toggleBanUser(id);
      setUsers((prev) => prev.map((u) => (u._id === id ? data.user : u)));
      toast.success(data.message);
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div>
      <div className="mb-6 flex gap-2 overflow-x-auto border-b border-white/10 pb-1">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              tab === t ? 'bg-primary text-white' : 'bg-white/5 text-webwhite/70 hover:bg-white/10'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'Overview' && stats && (
        <div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <StatCard label="Total Users" value={stats.totalUsers} />
            <StatCard label="Total Posts" value={stats.totalPosts} />
            <StatCard label="Total Comments" value={stats.totalComments} />
            <StatCard label="Active Users (7d)" value={stats.activeUsers} />
          </div>

          <h3 className="comic-heading mt-10 mb-4 text-xl text-accent">🕸 Trending Posts</h3>
          <div className="glass-card divide-y divide-white/10">
            {stats.trendingPosts.map((p) => (
              <Link
                key={p._id}
                to={`/blog/${p.slug}`}
                className="flex items-center justify-between p-4 hover:bg-white/5"
              >
                <span className="font-semibold">{p.title}</span>
                <span className="text-sm text-accent">Score: {p.score}</span>
              </Link>
            ))}
          </div>

          <h3 className="comic-heading mt-10 mb-4 text-xl text-accent">Recent Posts</h3>
          <div className="glass-card divide-y divide-white/10">
            {stats.recentPosts.map((p) => (
              <div key={p._id} className="flex items-center justify-between p-4">
                <div>
                  <p className="font-semibold">{p.title}</p>
                  <p className="text-xs text-webwhite/50">by {p.author?.name}</p>
                </div>
                <span className="text-xs text-webwhite/50">{timeAgo(p.createdAt)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'Users' && (
        <div className="glass-card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-webwhite/60">
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b border-white/5">
                  <td className="p-4 font-semibold">{u.name}</td>
                  <td className="p-4 text-webwhite/70">{u.email}</td>
                  <td className="p-4">
                    <span className="rounded-full bg-secondary px-2 py-1 text-xs text-accent">
                      {u.role}
                    </span>
                  </td>
                  <td className="p-4">
                    {u.isBanned ? (
                      <span className="text-primary">Banned</span>
                    ) : (
                      <span className="text-green-400">Active</span>
                    )}
                  </td>
                  <td className="p-4">
                    {u.role !== 'admin' && (
                      <button
                        onClick={() => handleToggleBan(u._id)}
                        className="flex items-center gap-1 text-xs font-semibold text-webwhite/70 hover:text-primary"
                      >
                        {u.isBanned ? <FiCheckCircle /> : <FiSlash />}
                        {u.isBanned ? 'Unban' : 'Ban'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'Posts' && (
        <div className="glass-card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-webwhite/60">
                <th className="p-4">Title</th>
                <th className="p-4">Author</th>
                <th className="p-4">Category</th>
                <th className="p-4">Likes</th>
                <th className="p-4">Comments</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p._id} className="border-b border-white/5">
                  <td className="p-4 font-semibold">
                    <Link to={`/blog/${p.slug}`} className="hover:text-accent">
                      {p.title}
                    </Link>
                  </td>
                  <td className="p-4 text-webwhite/70">{p.author?.name}</td>
                  <td className="p-4 text-webwhite/70">{p.category}</td>
                  <td className="p-4">{p.likes?.length || 0}</td>
                  <td className="p-4">{p.commentsCount}</td>
                  <td className="p-4">
                    <button
                      onClick={() => handleDeletePost(p._id)}
                      className="flex items-center gap-1 text-xs font-semibold text-webwhite/70 hover:text-primary"
                    >
                      <FiTrash2 /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'Comments' && (
        <div className="glass-card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-webwhite/60">
                <th className="p-4">Comment</th>
                <th className="p-4">User</th>
                <th className="p-4">Post</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {comments.map((c) => (
                <tr key={c._id} className="border-b border-white/5">
                  <td className="max-w-xs truncate p-4">{c.text}</td>
                  <td className="p-4 text-webwhite/70">{c.userId?.name}</td>
                  <td className="p-4">
                    <Link to={`/blog/${c.postId?.slug}`} className="text-webwhite/70 hover:text-accent">
                      {c.postId?.title}
                    </Link>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => handleDeleteComment(c._id)}
                      className="flex items-center gap-1 text-xs font-semibold text-webwhite/70 hover:text-primary"
                    >
                      <FiTrash2 /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
