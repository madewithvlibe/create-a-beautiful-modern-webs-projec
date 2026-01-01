'use client';
import { getStorageFileUrl } from '@/lib/storage';

import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import Button from '@/components/Button';
import MasonryGallery from '@/components/MasonryGallery';
import { FiUsers, FiStar, FiHeart, FiCamera } from 'react-icons/fi';

export default function WeddingPage() {
  const features = [
    {
      icon: <FiUsers size={32} />,
      title: 'Capacity',
      description: 'Accommodate up to 150 guests in our elegant glass-enclosed venue'
    },
    {
      icon: <FiStar size={32} />,
      title: 'Exclusive Use',
      description: 'Complete privacy for your special day with exclusive venue access'
    },
    {
      icon: <FiHeart size={32} />,
      title: 'Natural Beauty',
      description: 'Stunning mountain and wilderness views as your backdrop'
    },
    {
      icon: <FiCamera size={32} />,
      title: 'Perfect Setting',
      description: 'Breathtaking photo opportunities throughout the estate'
    }
  ];

  const galleryImages = [
    {
      url: getStorageFileUrl('20230826-Reception-185-scaled.jpg'),
      alt: 'The Glass Barn Reception'
    },
    {
      url: getStorageFileUrl('_C5A0028.jpg'),
      alt: 'Wedding Ceremony Setup'
    },
    {
      url: getStorageFileUrl('C5A0536.jpg'),
      alt: 'Venue Views'
    },
    {
      url: getStorageFileUrl('DM-6.jpeg'),
      alt: 'Glass Barn Exterior'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        backgroundImage={getStorageFileUrl('20230826-Reception-185-scaled.jpg')}
        title="THE GLASS BARN"
        subtitle="Where Love Meets Nature"
        height="h-screen"
      >
        <Button href="/contact" variant="outline" size="lg">
          Book a Viewing
        </Button>
      </Hero>

      {/* Introduction Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2
              className="text-4xl md:text-5xl font-thin tracking-widest mb-6"
              style={{ color: '#455441', fontFamily: 'Helvetica Neue, Helvetica, sans-serif' }}
            >
              YOUR DREAM WEDDING AWAITS
            </h2>
            <div className="w-24 h-px bg-[#455441] mx-auto mb-8" />
            <p
              className="text-lg font-light text-gray-700 leading-relaxed mb-6"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              The Glass Barn at Duma Manzi offers a unique blend of modern elegance and natural beauty.
              Our stunning glass-enclosed venue provides panoramic views of the KwaZulu-Natal wilderness,
              creating an unforgettable backdrop for your special day.
            </p>
            <p
              className="text-lg font-light text-gray-700 leading-relaxed"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              With its contemporary architecture seamlessly integrated into the landscape, The Glass Barn
              offers the perfect balance of sophisticated style and organic charm. Every detail has been
              thoughtfully designed to make your wedding celebration truly exceptional.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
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
              VENUE HIGHLIGHTS
            </h2>
            <div className="w-24 h-px bg-[#455441] mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 bg-white rounded-sm"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="inline-flex items-center justify-center w-16 h-16 mb-4"
                  style={{ color: '#455441' }}
                >
                  {feature.icon}
                </motion.div>
                <h3
                  className="text-lg font-light tracking-wide mb-2"
                  style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-sm font-light text-gray-600"
                  style={{ fontFamily: 'Lato, sans-serif' }}
                >
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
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
              WEDDING PACKAGES
            </h2>
            <div className="w-24 h-px bg-[#455441] mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gray-50 p-8 rounded-sm"
            >
              <h3
                className="text-2xl font-light tracking-wide mb-6"
                style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
              >
                What's Included
              </h3>
              <ul className="space-y-3">
                {[
                  'Exclusive venue access for the day',
                  'Ceremony and reception areas',
                  'Tables, chairs, and basic decor',
                  'Stunning natural backdrop',
                  'Bridal preparation suite',
                  'Dedicated event coordinator',
                  'Ample parking facilities',
                  'Professional catering options'
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#455441] mt-2 flex-shrink-0" />
                    <span
                      className="font-light text-gray-700"
                      style={{ fontFamily: 'Lato, sans-serif' }}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gray-50 p-8 rounded-sm"
            >
              <h3
                className="text-2xl font-light tracking-wide mb-6"
                style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
              >
                Additional Services
              </h3>
              <ul className="space-y-3">
                {[
                  'Accommodation in eco lodges',
                  'Spa treatments for bridal party',
                  'Nature walks and activities',
                  'Photography location access',
                  'Rehearsal dinner venue',
                  'Post-wedding breakfast',
                  'Custom decor arrangements',
                  'Vendor coordination'
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#455441] mt-2 flex-shrink-0" />
                    <span
                      className="font-light text-gray-700"
                      style={{ fontFamily: 'Lato, sans-serif' }}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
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
              GALLERY
            </h2>
            <div className="w-24 h-px bg-[#455441] mx-auto" />
          </motion.div>

          <MasonryGallery images={galleryImages} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#455441]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2
              className="text-4xl md:text-5xl font-thin tracking-widest text-white mb-6"
              style={{ fontFamily: 'Helvetica Neue, Helvetica, sans-serif' }}
            >
              START YOUR JOURNEY
            </h2>
            <p
              className="text-lg font-light text-white/90 mb-8"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Book a viewing to experience The Glass Barn in person
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" variant="outline" size="lg">
                Schedule a Viewing
              </Button>
              <Button href="https://instagram.com/theglassbarn_venue" variant="outline" size="lg">
                View on Instagram
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
