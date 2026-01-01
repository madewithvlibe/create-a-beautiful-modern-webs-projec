'use client';
import { getStorageFileUrl } from '@/lib/storage';

import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import Button from '@/components/Button';
import MasonryGallery from '@/components/MasonryGallery';
import { FiBed, FiWind, FiDroplet, FiSun } from 'react-icons/fi';

export default function SandstoneLodgePage() {
  const amenities = [
    { icon: <FiBed size={24} />, title: 'King Size Bed', description: 'Luxurious bedding with premium linens' },
    { icon: <FiWind size={24} />, title: 'Air Conditioning', description: 'Climate control for your comfort' },
    { icon: <FiDroplet size={24} />, title: 'En-suite Bathroom', description: 'Modern bathroom with eco-friendly amenities' },
    { icon: <FiSun size={24} />, title: 'Private Deck', description: 'Stunning mountain views from your private space' }
  ];

  const galleryImages = [
    {
      url: getStorageFileUrl('DM-6.jpeg'),
      alt: 'Sandstone Lodge Exterior'
    },
    {
      url: getStorageFileUrl('IMG_3032.jpg'),
      alt: 'Lodge Views'
    },
    {
      url: getStorageFileUrl('IMG_3027.jpg'),
      alt: 'Interior Design'
    },
    {
      url: getStorageFileUrl('C5A0536.jpg'),
      alt: 'Lodge Amenities'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        backgroundImage={getStorageFileUrl('DM-6.jpeg')}
        title="SANDSTONE LODGE"
        subtitle="Rustic Charm Meets Modern Luxury"
        height="h-[80vh]"
      >
        <Button href="/contact" variant="outline" size="lg">
          Book Now
        </Button>
      </Hero>

      {/* Description Section */}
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
              YOUR MOUNTAIN SANCTUARY
            </h2>
            <div className="w-24 h-px bg-[#455441] mx-auto mb-8" />
            <p
              className="text-lg font-light text-gray-700 leading-relaxed mb-6"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Sandstone Lodge offers a perfect blend of rustic charm and contemporary comfort.
              Perched on the mountainside with breathtaking views of the KwaZulu-Natal wilderness,
              this lodge provides an intimate retreat for those seeking both adventure and relaxation.
            </p>
            <p
              className="text-lg font-light text-gray-700 leading-relaxed"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Wake up to the sounds of nature, enjoy sundowners on your private deck,
              and immerse yourself in the beauty of the African wilderness while enjoying
              all the modern amenities you need for a comfortable stay.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Amenities Section */}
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
              AMENITIES
            </h2>
            <div className="w-24 h-px bg-[#455441] mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {amenities.map((amenity, index) => (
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
                  {amenity.icon}
                </motion.div>
                <h3
                  className="text-lg font-light tracking-wide mb-2"
                  style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                >
                  {amenity.title}
                </h3>
                <p
                  className="text-sm font-light text-gray-600"
                  style={{ fontFamily: 'Lato, sans-serif' }}
                >
                  {amenity.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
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
              BOOK YOUR STAY
            </h2>
            <p
              className="text-lg font-light text-white/90 mb-8"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Experience the magic of Sandstone Lodge
            </p>
            <Button href="/contact" variant="outline" size="lg">
              Contact Us
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
