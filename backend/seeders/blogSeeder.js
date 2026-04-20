const Blog = require('../models/blog.model');
const Admin = require('../models/admin.model');
const connectDB = require('../utils/database');
require('dotenv').config();

const sampleBlogs = [
    {
        title: 'Getting Started with Modern Web Development',
        slug: 'getting-started-modern-web-development',
        excerpt: 'Learn the fundamentals of modern web development including HTML, CSS, JavaScript, and popular frameworks.',
        content: `<h2>Introduction</h2>
<p>Modern web development has evolved significantly over the past decade. Today's developers have access to powerful tools, frameworks, and best practices that make building web applications more efficient and enjoyable.</p>

<h2>The Fundamentals</h2>
<p>Every web developer should have a solid understanding of HTML, CSS, and JavaScript. These are the building blocks of the web and form the foundation for everything else you'll learn.</p>

<h2>Popular Frameworks</h2>
<p>Frameworks like React, Vue, and Angular have revolutionized how we build user interfaces. They provide structure, reusability, and efficiency to our development process.</p>

<h2>Best Practices</h2>
<ul>
<li>Write clean, maintainable code</li>
<li>Follow accessibility guidelines</li>
<li>Optimize for performance</li>
<li>Test your code thoroughly</li>
<li>Stay updated with industry trends</li>
</ul>`,
        category: 'Web Development',
        tags: ['JavaScript', 'HTML', 'CSS', 'Tutorial'],
        status: 'published',
        metaTitle: 'Getting Started with Modern Web Development - Complete Guide',
        metaDescription: 'Comprehensive guide to modern web development covering HTML, CSS, JavaScript and popular frameworks.',
        metaKeywords: ['web development', 'javascript', 'html', 'css', 'programming']
    },
    {
        title: 'Building Scalable APIs with Node.js',
        slug: 'building-scalable-apis-nodejs',
        excerpt: 'Best practices and patterns for creating robust, scalable REST APIs using Node.js and Express.',
        content: `<h2>Why Node.js for APIs?</h2>
<p>Node.js has become the go-to platform for building APIs due to its non-blocking I/O model, rich ecosystem, and JavaScript everywhere approach.</p>

<h2>Setting Up Your API</h2>
<p>Start with Express.js as your foundation. It provides a minimal yet powerful framework for building web applications and APIs.</p>

<h2>Best Practices</h2>
<ol>
<li>Use proper HTTP status codes</li>
<li>Implement authentication and authorization</li>
<li>Validate input data</li>
<li>Handle errors gracefully</li>
<li>Document your API</li>
</ol>

<h2>Scaling Considerations</h2>
<p>As your API grows, consider implementing caching, load balancing, and microservices architecture to maintain performance.</p>`,
        category: 'Backend Development',
        tags: ['Node.js', 'API', 'Express', 'Backend'],
        status: 'published',
        metaTitle: 'Building Scalable APIs with Node.js - Best Practices Guide',
        metaDescription: 'Learn how to build robust, scalable REST APIs using Node.js and Express with best practices.',
        metaKeywords: ['nodejs', 'api', 'express', 'backend', 'rest api']
    },
    {
        title: 'Understanding React Hooks',
        slug: 'understanding-react-hooks',
        excerpt: 'A deep dive into React Hooks and how they simplify state management and side effects in functional components.',
        content: `<h2>Introduction to Hooks</h2>
<p>React Hooks were introduced in React 16.8, allowing developers to use state and other React features in functional components.</p>

<h2>Common Hooks</h2>
<h3>useState</h3>
<p>The most basic hook for managing state in functional components.</p>

<h3>useEffect</h3>
<p>Handles side effects like data fetching, subscriptions, and manual DOM manipulations.</p>

<h3>useContext</h3>
<p>Provides a way to pass data through the component tree without prop drilling.</p>

<h2>Custom Hooks</h2>
<p>Create your own hooks to reuse stateful logic across multiple components.</p>

<h2>Best Practices</h2>
<ul>
<li>Only call hooks at the top level</li>
<li>Only call hooks from React functions</li>
<li>Use the ESLint plugin for hooks</li>
<li>Keep hooks pure and focused</li>
</ul>`,
        category: 'Frontend Development',
        tags: ['React', 'Hooks', 'JavaScript', 'Frontend'],
        status: 'published',
        metaTitle: 'Understanding React Hooks - Complete Tutorial',
        metaDescription: 'Master React Hooks with this comprehensive guide covering useState, useEffect, and custom hooks.',
        metaKeywords: ['react', 'hooks', 'javascript', 'frontend', 'react hooks']
    }
];

const seedBlogs = async () => {
    try {
        await connectDB();

        // Find the admin user
        const admin = await Admin.findOne({ email: 'admin@example.com' });
        if (!admin) {
            console.log('❌ Admin user not found. Please run adminSeeder first.');
            process.exit(1);
        }

        // Check if blogs already exist
        const existingBlogs = await Blog.countDocuments();
        if (existingBlogs > 0) {
            console.log('Blogs already exist in the database. Skipping seeding.');
            process.exit(0);
        }

        // Create blogs
        const blogsWithAuthor = sampleBlogs.map(blog => ({
            ...blog,
            author: admin._id,
            authorName: admin.username,
            publishedAt: new Date()
        }));

        await Blog.insertMany(blogsWithAuthor);

        console.log('✅ Sample blogs created successfully!');
        console.log(`Created ${sampleBlogs.length} blog posts`);

        process.exit(0);
    } catch (error) {
        console.error('Error seeding blogs:', error);
        process.exit(1);
    }
};

seedBlogs();
