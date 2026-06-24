// client/src/pages/SingleBlog.jsx
// Displays a single blog post in full, with like/bookmark actions, author
// info, edit/delete controls for the owner, and the "Multiverse Discussions"
// threaded comment section.

import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FiEdit2, FiTrash2, FiEye, FiClock } from 'react-icons/fi';
import * as postService from '../services/postService';
import * as commentService from '../services/commentService';
import { useAuth } from '../context/AuthContext';
import { timeAgo } from '../utils/timeAgo';
import LikeButton from '../components/LikeButton';
import BookmarkButton from '../components/BookmarkButton';
import CategoryBadge from '../components/CategoryBadge';
import CommentForm from '../components/CommentForm';
import CommentItem from '../components/CommentItem';
import Loader from '../components/Loader';

const SingleBlog = () => {
  const { slug } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [bookmarked, setBookmarked] = useState(false);

  const loadComments = useCallback(async (postId) => {
    const tree = await commentService.getCommentsForPost(postId);
    setComments(tree);
  }, []);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await postService.getPostBySlug(slug);
        setPost(data);
        setLikesCount(data.likes?.length || 0);
        setLiked(user ? data.likes?.some((id) => id === user._id) : false);
        setBookmarked(user?.bookmarks?.some((id) => id === data._id || id?._id === data._id) || false);
        await loadComments(data._id);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug, user, loadComments]);

  const handleToggleLike = async () => {
    if (!user) return toast.error('Please log in to like posts');
    try {
      const data = await postService.toggleLikePost(post._id);
      setLiked(data.liked);
      setLikesCount(data.likesCount);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleToggleBookmark = async () => {
    if (!user) return toast.error('Please log in to bookmark posts');
    try {
      const data = await postService.toggleBookmarkPost(post._id);
      setBookmarked(data.bookmarked);
      toast.success(data.bookmarked ? 'Saved to bookmarks' : 'Removed from bookmarks');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDeletePost = async () => {
    if (!window.confirm('Delete this post permanently?')) return;
    try {
      await postService.deletePost(post._id);
      toast.success('Post deleted');
      navigate('/blogs');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleNewComment = async (text) => {
    try {
      await commentService.createComment({ postId: post._id, text });
      toast.success('Comment posted');
      await loadComments(post._id);
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader fullScreen />;
  if (!post) return <p className="py-20 text-center">Post not found.</p>;

  const isOwner = user && post.author?._id === user._id;

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-4 flex items-center justify-between">
          <CategoryBadge category={post.category} />
          {(isOwner || user?.role === 'admin') && (
            <div className="flex gap-2">
              {isOwner && (
                <Link
                  to={`/edit/${post._id}`}
                  className="flex items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold hover:border-accent hover:text-accent"
                >
                  <FiEdit2 /> Edit
                </Link>
              )}
              <button
                onClick={handleDeletePost}
                className="flex items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold hover:border-primary hover:text-primary"
              >
                <FiTrash2 /> Delete
              </button>
            </div>
          )}
        </div>

        <h1 className="comic-heading text-3xl leading-tight text-webwhite sm:text-4xl">
          {post.title}
        </h1>

        <div className="mt-4 flex items-center gap-4 text-sm text-webwhite/60">
          <div className="flex items-center gap-2">
            <img src={post.author?.avatar} alt={post.author?.name} className="h-8 w-8 rounded-full" />
            <span className="font-semibold text-webwhite">{post.author?.name}</span>
          </div>
          <span>{timeAgo(post.createdAt)}</span>
          <span className="flex items-center gap-1">
            <FiClock /> {post.readTime} min
          </span>
          <span className="flex items-center gap-1">
            <FiEye /> {post.views}
          </span>
        </div>

        <img
          src={post.coverImage}
          alt={post.title}
          className="comic-panel my-8 w-full rounded-lg object-cover"
        />

        <div className="prose prose-invert max-w-none whitespace-pre-wrap text-webwhite/90">
          {post.content}
        </div>

        <div className="mt-8 flex items-center gap-3 border-y border-white/10 py-4">
          <LikeButton liked={liked} count={likesCount} onToggle={handleToggleLike} />
          <BookmarkButton bookmarked={bookmarked} onToggle={handleToggleBookmark} />
        </div>

        {/* Author section */}
        <div className="glass-card mt-8 flex items-center gap-4 p-5">
          <img src={post.author?.avatar} alt={post.author?.name} className="h-14 w-14 rounded-full" />
          <div>
            <p className="font-bold text-webwhite">{post.author?.name}</p>
            <p className="text-sm text-webwhite/60">{post.author?.bio}</p>
          </div>
        </div>

        {/* Comments */}
        <section className="mt-12">
          <h2 className="comic-heading mb-6 text-2xl text-accent">🕸 Multiverse Discussions</h2>

          {user ? (
            <div className="mb-8">
              <CommentForm onSubmit={handleNewComment} />
            </div>
          ) : (
            <p className="mb-8 text-sm text-webwhite/60">
              <Link to="/login" className="font-semibold text-accent hover:underline">
                Log in
              </Link>{' '}
              to join the discussion.
            </p>
          )}

          {comments.length === 0 ? (
            <p className="text-webwhite/60">No discussions yet. Start the conversation!</p>
          ) : (
            <div className="flex flex-col gap-1">
              {comments.map((comment) => (
                <CommentItem
                  key={comment._id}
                  comment={comment}
                  postId={post._id}
                  onChanged={() => loadComments(post._id)}
                />
              ))}
            </div>
          )}
        </section>
      </motion.div>
    </article>
  );
};

export default SingleBlog;
