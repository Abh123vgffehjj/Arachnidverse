// client/src/components/CommentForm.jsx
// Simple textarea + submit form, reused for top-level comments and replies.

import { useState } from 'react';

const CommentForm = ({ onSubmit, placeholder = 'Share your thoughts...', autoFocus = false, submitLabel = 'Post' }) => {
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSubmitting(true);
    try {
      await onSubmit(text.trim());
      setText('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        rows={3}
        maxLength={1000}
        className="w-full rounded-lg border border-white/10 bg-white/5 p-3 text-sm text-webwhite placeholder:text-webwhite/40 focus:border-accent focus:outline-none"
      />
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={submitting || !text.trim()}
          className="rounded-full bg-primary px-4 py-1.5 text-sm font-bold text-white disabled:opacity-50"
        >
          {submitting ? 'Posting...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default CommentForm;
