// server/models/Post.js
// Defines the Post (blog) schema, including engagement metrics used
// for the "Spider Sense Trending" algorithm.

const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: 150,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Technology',
        'AI',
        'Programming',
        'Web Development',
        'Mobile Development',
        'Career',
        'Education',
        'General',
      ],
      default: 'General',
    },
    coverImage: {
      type: String,
      default: 'https://api.dicebear.com/7.x/shapes/svg?seed=arachnidverse-cover',
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    views: {
      type: Number,
      default: 0,
    },
    commentsCount: {
      type: Number,
      default: 0,
    },
    readTime: {
      type: Number, // estimated minutes to read
      default: 1,
    },
  },
  { timestamps: true }
);

// Text index to support search across title and content
postSchema.index({ title: 'text', content: 'text' });

// Virtual: number of likes (avoids sending the whole likes array to the client
// unless explicitly needed)
postSchema.virtual('likesCount').get(function () {
  return this.likes?.length || 0;
});

postSchema.set('toJSON', { virtuals: true });
postSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Post', postSchema);
