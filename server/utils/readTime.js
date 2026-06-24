// server/utils/readTime.js
// Estimates reading time in minutes based on average adult reading speed
// (~200 words per minute), with a minimum of 1 minute.

const estimateReadTime = (content = '') => {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

module.exports = estimateReadTime;
