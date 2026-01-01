'use client';
import { getStorageFileUrl } from '@/lib/storage';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Hero from '@/components/Hero';
import Button from '@/components/Button';
import { FiArrowRight } from 'react-icons/fi';

export default function LodgesPage() {
  const lodges = [
    {
      id: 'sandstone',
      name: 'Sandstone Lodge',
      slug: 'sandstone-lodge',
      description: 'A perfect blend of rustic charm and modern luxury, Sandstone Lodge offers breathtaking views and ultimate comfort.',
      image: getStorageFileUrl('DM-6.jpeg'),
      features: ['King Size Bed', 'Private Deck', 'En-suite Bathroom', 'Mountain Views'],
      available: true
    },
    {
      id: 'fish-eagle',
      name: 'Fish Eagle Lodge',
      slug: 'fish-eagle-lodge',
      description: 'Named after the majestic African Fish Eagle, this lodge combines elegance with nature, providing an unforgettable wilderness experience.',
      image: getStorageFileUrl('DM-5.jpeg'),
      features: ['Queen Size Bed', 'Outdoor Shower', 'Wildlife Viewing', 'Private Plunge Pool'],
      available: true
    },
    {
      id: 'rock',
      name: 'Rock Lodge',
      slug: 'rock-lodge',
      description: 'Our newest addition opening soon. Built into the natural rock formations, offering an intimate connection with the wilderness.',
      image: getStorageFileUrl('DM-4.jpeg'),
      features: ['Exclusive Design', 'Premium Amenities', 'Panoramic Views', 'Luxury Finishes'],
      available: false
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        backgroundImage={getStorageFileUrl('IMG_3586.jpg')}
        title="OUR LODGES"
        subtitle="Discover your perfect wilderness sanctuary"
        height="h-[70vh]"
      />

      {/* Lodges Grid */}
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
              CHOOSE YOUR RETREAT
            </h2>
            <div className="w-24 h-px bg-[#455441] mx-auto mb-6" />
            <p
              className="text-lg font-light text-gray-600 max-w-3xl mx-auto"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Each lodge is thoughtfully designed to provide an intimate connection with nature
              while offering modern comforts and sustainable luxury.
            </p>
          </motion.div>

          <div className="space-y-24">
            {lodges.map((lodge, index) => (
              <motion.div
                key={lodge.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`relative h-96 overflow-hidden rounded-sm ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={lodge.image}
                    alt={lodge.name}
                    className="w-full h-full object-cover"
                  />
                  {!lodge.available && (
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-sm">
                      <span
                        className="text-sm font-light tracking-wide"
                        style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                      >
                        COMING SOON
                      </span>
                    </div>
                  )}
                </motion.div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <h3
                    className="text-3xl md:text-4xl font-thin tracking-widest mb-4"
                    style={{ color: '#455441', fontFamily: 'Helvetica Neue, Helvetica, sans-serif' }}
                  >
                    {lodge.name}
                  </h3>
                  <div className="w-16 h-px bg-[#455441] mb-6" />
                  <p
                    className="text-lg font-light text-gray-700 leading-relaxed mb-8"
                    style={{ fontFamily: 'Lato, sans-serif' }}
                  >
                    {lodge.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {lodge.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <div className="w-1 h-1 rounded-full bg-[#455441]" />
                        <span
                          className="text-sm font-light"
                          style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                        >
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {lodge.available ? (
                    <Link href={`/lodges/${lodge.slug}`}>
                      <motion.div
                        whileHover={{ x: 5 }}
                        className="inline-flex items-center space-x-2 text-[#455441] hover:opacity-70 transition-opacity"
                      >
                        <span
                          className="font-light tracking-wide"
                          style={{ fontFamily: 'Lato, sans-serif' }}
                        >
                          View Details
                        </span>
                        <FiArrowRight />
                      </motion.div>
                    </Link>
                  ) : (
                    <Button href="/contact" variant="primary" size="md">
                      Get Notified
                    </Button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
              READY TO ESCAPE?
            </h2>
            <p
              className="text-lg font-light text-gray-600 mb-8"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Book your wilderness retreat today and experience the magic of Duma Manzi
            </p>
            <Button href="/contact" variant="primary" size="lg">
              Book Your Stay
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
