'use client';
import { getStorageFileUrl } from '@/lib/storage';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Hero from '@/components/Hero';
import { FiClock, FiUser } from 'react-icons/fi';

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: 'Sustainable Tourism: Our Journey to Safari Awards Recognition',
      excerpt: 'Discover how Duma Manzi became a 2025 Safari Awards Finalist for Best Ecologically Responsible Safari Property.',
      image: getStorageFileUrl('DM-6.jpeg'),
      author: 'Duma Manzi Team',
      date: 'December 15, 2024',
      category: 'Conservation'
    },
    {
      id: 2,
      title: 'The Perfect Wedding Venue: Planning Your Glass Barn Celebration',
      excerpt: 'Everything you need to know about planning your dream wedding at The Glass Barn, from ceremony to reception.',
      image: getStorageFileUrl('20230826-Reception-185-scaled.jpg'),
      author: 'Wedding Team',
      date: 'December 10, 2024',
      category: 'Weddings'
    },
    {
      id: 3,
      title: 'Wildlife Encounters: A Guide to KwaZulu-Natal\'s Natural Wonders',
      excerpt: 'From majestic eagles to fascinating flora, explore the incredible biodiversity of our wilderness retreat.',
      image: getStorageFileUrl('IMG_3586.jpg'),
      author: 'Nature Guide',
      date: 'December 5, 2024',
      category: 'Wildlife'
    },
    {
      id: 4,
      title: 'Eco-Luxury: How We Balance Comfort and Conservation',
      excerpt: 'Behind the scenes look at our sustainable practices and commitment to environmental responsibility.',
      image: getStorageFileUrl('DM-5.jpeg'),
      author: 'Duma Manzi Team',
      date: 'November 28, 2024',
      category: 'Sustainability'
    },
    {
      id: 5,
      title: 'Lodge Life: What to Expect During Your Stay',
      excerpt: 'A day in the life at Duma Manzi - from sunrise safaris to sunset cocktails on your private deck.',
      image: getStorageFileUrl('IMG_3032.jpg'),
      author: 'Guest Relations',
      date: 'November 20, 2024',
      category: 'Guest Experience'
    },
    {
      id: 6,
      title: 'The Story Behind Our Name: Duma Manzi',
      excerpt: 'Learn about the meaning and significance of our name and connection to the local Zulu culture.',
      image: getStorageFileUrl('IMG_3027.jpg'),
      author: 'Duma Manzi Team',
      date: 'November 15, 2024',
      category: 'Our Story'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        backgroundImage={getStorageFileUrl('IMG_3018.jpg')}
        title="BLOG"
        subtitle="Stories from the Wilderness"
        height="h-[60vh]"
      />

      {/* Blog Posts Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2
              className="text-4xl md:text-5xl font-thin tracking-widest mb-4"
              style={{ color: '#455441', fontFamily: 'Helvetica Neue, Helvetica, sans-serif' }}
            >
              LATEST ARTICLES
            </h2>
            <div className="w-24 h-px bg-[#455441] mx-auto mb-6" />
            <p
              className="text-lg font-light text-gray-600 max-w-3xl mx-auto"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Explore our collection of stories, guides, and insights about life at Duma Manzi
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <Link href={`/blog/${post.id}`}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative h-64 overflow-hidden"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-sm">
                      <span
                        className="text-xs font-light tracking-wide"
                        style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                      >
                        {post.category}
                      </span>
                    </div>
                  </motion.div>
                </Link>

                <div className="p-6">
                  <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <FiUser size={14} />
                      <span style={{ fontFamily: 'Lato, sans-serif' }}>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FiClock size={14} />
                      <span style={{ fontFamily: 'Lato, sans-serif' }}>{post.date}</span>
                    </div>
                  </div>

                  <Link href={`/blog/${post.id}`}>
                    <h3
                      className="text-xl font-light tracking-wide mb-3 hover:opacity-70 transition-opacity"
                      style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                    >
                      {post.title}
                    </h3>
                  </Link>

                  <p
                    className="text-sm font-light text-gray-600 leading-relaxed mb-4"
                    style={{ fontFamily: 'Lato, sans-serif' }}
                  >
                    {post.excerpt}
                  </p>

                  <Link
                    href={`/blog/${post.id}`}
                    className="text-sm font-light tracking-wide hover:opacity-70 transition-opacity"
                    style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                  >
                    Read More →
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2
              className="text-4xl md:text-5xl font-thin tracking-widest mb-6"
              style={{ color: '#455441', fontFamily: 'Helvetica Neue, Helvetica, sans-serif' }}
            >
              STAY UPDATED
            </h2>
            <div className="w-24 h-px bg-[#455441] mx-auto mb-8" />
            <p
              className="text-lg font-light text-gray-600 mb-8"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Subscribe to our newsletter for the latest stories, special offers, and wilderness insights
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 bg-white border border-gray-200 rounded-sm focus:outline-none focus:border-[#455441] transition-colors font-light"
                style={{ fontFamily: 'Lato, sans-serif' }}
              />
              <button
                type="submit"
                className="px-8 py-3 bg-[#455441] text-white rounded-sm hover:bg-[#556552] transition-colors font-light tracking-wide"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
