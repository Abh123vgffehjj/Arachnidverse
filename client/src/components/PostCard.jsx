// client/src/components/PostCard.jsx
// Modern glassmorphism card used in listing grids (Home, Blog Listing,
// Profile "My Posts" / "Saved Posts" tabs).

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiMessageCircle, FiClock } from 'react-icons/fi';
import CategoryBadge from './CategoryBadge';

const PostCard = ({ post }) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="glass-card comic-panel flex h-full flex-col overflow-hidden"
    >
      <Link to={`/blog/${post.slug}`}>
        <img
          src={post.coverImage}
          alt={post.title}
          className="h-44 w-full object-cover"
          loading="lazy"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between">
          <CategoryBadge category={post.category} />
          <span className="flex items-center gap-1 text-xs text-webwhite/50">
            <FiClock /> {post.readTime} min read
          </span>
        </div>

        <Link to={`/blog/${post.slug}`}>
          <h3 className="comic-heading text-lg leading-snug text-webwhite hover:text-accent">
            {post.title}
          </h3>
        </Link>

        <div className="mt-auto flex items-center justify-between pt-2 text-sm text-webwhite/70">
          <div className="flex items-center gap-2">
            <img
              src={post.author?.avatar}
              alt={post.author?.name}
              className="h-6 w-6 rounded-full"
            />
            <span>{post.author?.name}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <FiHeart /> {post.likes?.length ?? post.likesCount ?? 0}
            </span>
            <span className="flex items-center gap-1">
              <FiMessageCircle /> {post.commentsCount ?? 0}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PostCard;
