// server/utils/trendingScore.js
// Implements the "Spider Sense Trending" formula:
// Trending Score = (5 × Blog Likes) + (3 × Comments) + (2 × Comment Likes)

const calculateTrendingScore = ({ likesCount = 0, commentsCount = 0, commentLikesTotal = 0 }) => {
  return 5 * likesCount + 3 * commentsCount + 2 * commentLikesTotal;
};

module.exports = calculateTrendingScore;
