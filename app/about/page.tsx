'use client';

import { motion } from 'framer-motion';
import { FiAward, FiHeart, FiGlobe, FiSun } from 'react-icons/fi';
import Hero from '@/components/Hero';
import Button from '@/components/Button';
import { getStorageFileUrl } from '@/lib/storage';

export default function AboutPage() {
  const values = [
    {
      icon: <FiGlobe size={32} />,
      title: 'Sustainability',
      description: 'Committed to eco-friendly practices and conservation of our natural environment'
    },
    {
      icon: <FiHeart size={32} />,
      title: 'Community',
      description: 'Supporting local communities and creating meaningful employment opportunities'
    },
    {
      icon: <FiSun size={32} />,
      title: 'Experience',
      description: 'Providing authentic wilderness experiences that connect guests with nature'
    },
    {
      icon: <FiAward size={32} />,
      title: 'Excellence',
      description: 'Delivering exceptional service and unforgettable moments for every guest'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        backgroundImage={getStorageFileUrl('IMG_3586.jpg')}
        title="ABOUT US"
        subtitle="Where Luxury Meets Conservation"
        height="h-[70vh]"
      />

      {/* Main Story Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2
                className="text-4xl md:text-5xl font-thin tracking-widest mb-6"
                style={{ color: '#455441', fontFamily: 'Helvetica Neue, Helvetica, sans-serif' }}
              >
                OUR STORY
              </h2>
              <div className="w-24 h-px bg-[#455441] mb-8" />
              <p
                className="text-lg font-light text-gray-700 leading-relaxed mb-6"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                Nestled in the heart of KwaZulu-Natal's breathtaking wilderness, Duma Manzi Eco Lodge & Spa
                was born from a vision to create a sanctuary where modern luxury harmonizes with environmental
                responsibility and cultural authenticity.
              </p>
              <p
                className="text-lg font-light text-gray-700 leading-relaxed mb-6"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                Our name, "Duma Manzi," combines the Zulu words for "thunder" and "water," reflecting the
                powerful natural forces that shape this remarkable landscape. We are proud stewards of this
                land, committed to preserving its beauty for future generations while sharing its wonders
                with travelers from around the world.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-96"
            >
              <img
                src={getStorageFileUrl('DM-6.jpeg')}
                alt="Duma Manzi Eco Lodge"
                className="w-full h-full object-cover rounded-sm"
              />
            </motion.div>
          </div>

          {/* Award Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gray-50 p-12 rounded-sm text-center"
          >
            <div className="max-w-4xl mx-auto">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center justify-center w-20 h-20 mb-6"
                style={{ color: '#455441' }}
              >
                <FiAward size={48} />
              </motion.div>
              <h3
                className="text-3xl md:text-4xl font-thin tracking-widest mb-4"
                style={{ color: '#455441', fontFamily: 'Helvetica Neue, Helvetica, sans-serif' }}
              >
                2025 SAFARI AWARDS FINALIST
              </h3>
              <div className="w-24 h-px bg-[#455441] mx-auto mb-6" />
              <p
                className="text-lg font-light text-gray-700 leading-relaxed"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                We are honored to be recognized as a finalist in the Best Ecologically Responsible Safari
                Property category, placing us among the top 2% of safari properties in Africa. This
                recognition reflects our unwavering commitment to sustainable tourism and environmental
                conservation.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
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
              OUR VALUES
            </h2>
            <div className="w-24 h-px bg-[#455441] mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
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
                  {value.icon}
                </motion.div>
                <h3
                  className="text-xl font-light tracking-wide mb-3"
                  style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                >
                  {value.title}
                </h3>
                <p
                  className="text-sm font-light text-gray-600 leading-relaxed"
                  style={{ fontFamily: 'Lato, sans-serif' }}
                >
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Conservation Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-96 lg:order-2"
            >
              <img
                src={getStorageFileUrl('IMG_3032.jpg')}
                alt="Conservation"
                className="w-full h-full object-cover rounded-sm"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:order-1"
            >
              <h2
                className="text-4xl md:text-5xl font-thin tracking-widest mb-6"
                style={{ color: '#455441', fontFamily: 'Helvetica Neue, Helvetica, sans-serif' }}
              >
                CONSERVATION<br />COMMITMENT
              </h2>
              <div className="w-24 h-px bg-[#455441] mb-8" />
              <p
                className="text-lg font-light text-gray-700 leading-relaxed mb-6"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                At Duma Manzi, sustainability isn't just a practice—it's our foundation. We implement
                comprehensive eco-friendly initiatives including solar energy, water conservation, waste
                reduction, and habitat preservation.
              </p>
              <p
                className="text-lg font-light text-gray-700 leading-relaxed mb-8"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                Every aspect of our operations is designed to minimize environmental impact while
                maximizing positive contributions to local communities and wildlife conservation efforts.
              </p>
              <Button href="/contact" variant="primary" size="md">
                Learn More
              </Button>
            </motion.div>
          </div>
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
              VISIT US
            </h2>
            <p
              className="text-lg font-light text-white/90 mb-8"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Experience the magic of Duma Manzi for yourself
            </p>
            <Button href="/contact" variant="outline" size="lg">
              Plan Your Visit
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
