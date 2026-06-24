// client/src/components/CommentItem.jsx
// Renders a single comment and recursively renders its replies, supporting
// unlimited nesting depth ("Comment ↳ Reply ↳ Reply ↳ Reply...").

import { useState } from 'react';
import toast from 'react-hot-toast';
import { FiHeart, FiCornerUpLeft, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { timeAgo } from '../utils/timeAgo';
import * as commentService from '../services/commentService';
import CommentForm from './CommentForm';

const CommentItem = ({ comment, postId, onChanged, depth = 0 }) => {
  const { user } = useAuth();
  const [replying, setReplying] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(comment.text);
  const [liked, setLiked] = useState(
    user ? comment.likes?.some((id) => id === user._id || id?._id === user._id) : false
  );
  const [likesCount, setLikesCount] = useState(comment.likes?.length || 0);

  const isOwner = user && (comment.userId?._id === user._id || comment.userId === user._id);

  const handleToggleLike = async () => {
    if (!user) return toast.error('Please log in to like comments');
    try {
      const data = await commentService.toggleLikeComment(comment._id);
      setLiked(data.liked);
      setLikesCount(data.likesCount);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleReply = async (text) => {
    try {
      await commentService.replyToComment({ postId, parentCommentId: comment._id, text });
      setReplying(false);
      toast.success('Reply posted');
      onChanged();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleEdit = async () => {
    if (!editText.trim()) return;
    try {
      await commentService.updateComment(comment._id, { text: editText.trim() });
      setEditing(false);
      toast.success('Comment updated');
      onChanged();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this comment and all its replies?')) return;
    try {
      await commentService.deleteComment(comment._id);
      toast.success('Comment deleted');
      onChanged();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className={depth > 0 ? 'ml-4 border-l border-white/10 pl-4 sm:ml-8' : ''}>
      <div className="flex gap-3 py-3">
        <img
          src={comment.userId?.avatar}
          alt={comment.userId?.name}
          className="h-9 w-9 flex-shrink-0 rounded-full"
        />
        <div className="flex-1">
          <div className="glass-card px-4 py-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-accent">{comment.userId?.name}</span>
              <span className="text-xs text-webwhite/40">
                {timeAgo(comment.createdAt)}
                {comment.isEdited ? ' · edited' : ''}
              </span>
            </div>

            {editing ? (
              <div className="mt-2 flex flex-col gap-2">
                <textarea
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  rows={2}
                  className="w-full rounded-lg border border-white/10 bg-white/5 p-2 text-sm focus:border-accent focus:outline-none"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleEdit}
                    className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-white"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditing(false)}
                    className="rounded-full border border-white/20 px-3 py-1 text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <p className="mt-1 whitespace-pre-wrap text-sm text-webwhite/90">{comment.text}</p>
            )}
          </div>

          <div className="mt-1 flex items-center gap-4 px-1 text-xs text-webwhite/60">
            <button
              onClick={handleToggleLike}
              className={`flex items-center gap-1 hover:text-primary ${liked ? 'text-primary' : ''}`}
            >
              <FiHeart fill={liked ? 'currentColor' : 'none'} /> {likesCount}
            </button>
            {user && (
              <button
                onClick={() => setReplying(!replying)}
                className="flex items-center gap-1 hover:text-accent"
              >
                <FiCornerUpLeft /> Reply
              </button>
            )}
            {isOwner && (
              <>
                <button
                  onClick={() => setEditing(!editing)}
                  className="flex items-center gap-1 hover:text-accent"
                >
                  <FiEdit2 /> Edit
                </button>
                <button
                  onClick={handleDelete}
                  className="flex items-center gap-1 hover:text-primary"
                >
                  <FiTrash2 /> Delete
                </button>
              </>
            )}
          </div>

          {replying && (
            <div className="mt-2">
              <CommentForm
                onSubmit={handleReply}
                placeholder={`Reply to ${comment.userId?.name}...`}
                submitLabel="Reply"
                autoFocus
              />
            </div>
          )}

          {/* Recursive rendering of nested replies */}
          {comment.replies?.length > 0 && (
            <div className="mt-2">
              {comment.replies.map((reply) => (
                <CommentItem
                  key={reply._id}
                  comment={reply}
                  postId={postId}
                  onChanged={onChanged}
                  depth={depth + 1}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommentItem;
