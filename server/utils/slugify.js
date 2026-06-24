// server/utils/slugify.js
// Generates a unique, URL-safe slug for a blog post title, appending a
// short random suffix to avoid collisions between posts with similar titles.

const slugify = require('slugify');

const generateSlug = (title) => {
  const base = slugify(title, { lower: true, strict: true, trim: true });
  const randomSuffix = Math.random().toString(36).substring(2, 8);
  return `${base}-${randomSuffix}`;
};

module.exports = generateSlug;
