// client/src/components/NotificationBell.jsx
// Bell icon with unread badge; opens a dropdown listing recent notifications.

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiBell } from 'react-icons/fi';
import { useNotifications } from '../context/NotificationContext';
import { timeAgo } from '../utils/timeAgo';

const messageFor = (type) => {
  switch (type) {
    case 'like_post':
      return 'liked your blog';
    case 'comment_post':
      return 'commented on your blog';
    case 'reply_comment':
      return 'replied to your comment';
    case 'like_comment':
      return 'liked your comment';
    default:
      return 'interacted with your content';
  }
};

const NotificationBell = () => {
  const { notifications, unreadCount, markOneAsRead, markAllRead } = useNotifications();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative rounded-full p-2 text-webwhite/80 hover:text-accent"
        aria-label="Notifications"
      >
        <FiBell size={20} />
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 max-h-96 overflow-y-auto rounded-xl glass-card p-2 shadow-glass">
          <div className="flex items-center justify-between px-2 py-1">
            <h4 className="font-semibold text-sm">🕸 Notifications</h4>
            {unreadCount > 0 && (
              <button onClick={markAllRead} className="text-xs text-accent hover:underline">
                Mark all read
              </button>
            )}
          </div>

          {notifications.length === 0 ? (
            <p className="px-2 py-4 text-center text-sm text-webwhite/60">
              No notifications yet.
            </p>
          ) : (
            notifications.map((n) => (
              <Link
                key={n._id}
                to={n.postId ? `/blog/${n.postId.slug}` : '#'}
                onClick={() => {
                  if (!n.isRead) markOneAsRead(n._id);
                  setOpen(false);
                }}
                className={`block rounded-lg px-2 py-2 text-sm hover:bg-white/5 ${
                  !n.isRead ? 'bg-white/5' : ''
                }`}
              >
                <span className="font-semibold text-accent">{n.sender?.name}</span>{' '}
                {messageFor(n.type)}
                <div className="text-xs text-webwhite/50">{timeAgo(n.createdAt)}</div>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
