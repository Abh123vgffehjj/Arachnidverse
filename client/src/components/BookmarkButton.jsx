// client/src/components/BookmarkButton.jsx
// Reusable bookmark/unbookmark toggle button.

import { motion } from 'framer-motion';
import { FiBookmark } from 'react-icons/fi';

const BookmarkButton = ({ bookmarked, onToggle }) => (
  <motion.button
    whileTap={{ scale: 0.85 }}
    onClick={onToggle}
    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
      bookmarked ? 'bg-accent text-secondary' : 'bg-white/5 text-webwhite/80 hover:bg-white/10'
    }`}
  >
    <FiBookmark size={18} fill={bookmarked ? 'currentColor' : 'none'} />
    {bookmarked ? 'Saved' : 'Save'}
  </motion.button>
);

export default BookmarkButton;
