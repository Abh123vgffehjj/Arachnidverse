// client/src/components/LikeButton.jsx
// Reusable like/unlike toggle button with optimistic UI updates.

import { motion } from 'framer-motion';
import { FiHeart } from 'react-icons/fi';

const LikeButton = ({ liked, count, onToggle, size = 18 }) => (
  <motion.button
    whileTap={{ scale: 0.85 }}
    onClick={onToggle}
    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
      liked ? 'bg-primary text-white' : 'bg-white/5 text-webwhite/80 hover:bg-white/10'
    }`}
  >
    <FiHeart size={size} fill={liked ? 'currentColor' : 'none'} />
    {count}
  </motion.button>
);

export default LikeButton;
