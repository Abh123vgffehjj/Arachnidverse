// server/utils/seed.js
// Optional helper script: creates an admin account and a few sample posts
// so the app isn't empty on first run. Run with: npm run seed

require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Post = require('../models/Post');
const generateSlug = require('./slugify');
const estimateReadTime = require('./readTime');

const run = async () => {
  await connectDB();

  const adminEmail = 'admin@arachnidverse.com';
  let admin = await User.findOne({ email: adminEmail });

  if (!admin) {
    admin = await User.create({
      name: 'ArachnidVerse Admin',
      email: adminEmail,
      password: 'Admin@12345', // change immediately after first login
      role: 'admin',
      bio: 'Keeper of the web. Official ArachnidVerse administrator.',
    });
    console.log('✅ Admin user created:', adminEmail, '(password: Admin@12345)');
  } else {
    console.log('ℹ️  Admin user already exists, skipping creation.');
  }

  const samplePosts = [
    {
      title: 'Welcome to ArachnidVerse',
      content:
        'ArachnidVerse is a community for storytellers across the multiverse of ideas. ' +
        'Write about technology, AI, programming, careers, and more. This is a sample seeded post — feel free to edit or delete it.',
      category: 'General',
    },
    {
      title: 'Getting Started with React and Tailwind CSS',
      content:
        'A quick primer on combining React with Tailwind CSS to build fast, responsive interfaces. ' +
        'This sample post demonstrates the blog reading experience in ArachnidVerse.',
      category: 'Web Development',
    },
  ];

  for (const data of samplePosts) {
    const exists = await Post.findOne({ title: data.title });
    if (!exists) {
      await Post.create({
        ...data,
        author: admin._id,
        slug: generateSlug(data.title),
        readTime: estimateReadTime(data.content),
      });
      console.log('✅ Seeded post:', data.title);
    }
  }

  console.log('🕸  Seeding complete.');
  await mongoose.connection.close();
  process.exit(0);
};

run().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
