'use client';

import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import Button from '@/components/Button';
import MasonryGallery from '@/components/MasonryGallery';
import { FiMapPin, FiAward, FiHeart } from 'react-icons/fi';
import { getStorageFileUrl } from '@/lib/storage';

export default function Home() {
  const heroImage = getStorageFileUrl('_C5A0028.jpg');

  const features = [
    {
      icon: <FiMapPin size={32} />,
      title: 'Wilderness Retreat',
      description: 'Nestled in the heart of KwaZulu-Natal, experience pristine nature and breathtaking landscapes.'
    },
    {
      icon: <FiAward size={32} />,
      title: '2025 Safari Awards Finalist',
      description: 'Recognized as one of the top 2% ecologically responsible safari properties in Africa.'
    },
    {
      icon: <FiHeart size={32} />,
      title: 'Luxury & Sustainability',
      description: 'Modern comfort meets environmental consciousness in our thoughtfully designed eco lodges.'
    }
  ];

  const galleryImages = [
    {
      url: getStorageFileUrl('DM-6.jpeg'),
      alt: 'Duma Manzi Eco Lodge'
    },
    {
      url: getStorageFileUrl('DM-5.jpeg'),
      alt: 'Lodge Interior'
    },
    {
      url: getStorageFileUrl('DM-4.jpeg'),
      alt: 'Nature Views'
    },
    {
      url: getStorageFileUrl('IMG_3586.jpg'),
      alt: 'Wildlife'
    },
    {
      url: getStorageFileUrl('IMG_3032.jpg'),
      alt: 'Landscape'
    },
    {
      url: getStorageFileUrl('IMG_3027.jpg'),
      alt: 'Eco Lodge'
    },
    {
      url: getStorageFileUrl('IMG_3018.jpg'),
      alt: 'Nature Reserve'
    },
    {
      url: getStorageFileUrl('C5A0536.jpg'),
      alt: 'Duma Manzi Views'
    },
    {
      url: getStorageFileUrl('DM-10.jpeg'),
      alt: 'Lodge Amenities'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        backgroundImage={heroImage}
        title="DUMA MANZI"
        subtitle="Eco Lodges & Wilderness Retreat"
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/lodges" variant="outline" size="lg">
            Explore Lodges
          </Button>
          <Button href="/wedding" variant="outline" size="lg">
            The Glass Barn
          </Button>
        </div>
      </Hero>

      {/* Features Section */}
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
              EXPERIENCE NATURE
            </h2>
            <div className="w-24 h-px bg-[#455441] mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="inline-flex items-center justify-center w-20 h-20 mb-6"
                  style={{ color: '#455441' }}
                >
                  {feature.icon}
                </motion.div>
                <h3
                  className="text-xl font-light tracking-wide mb-3"
                  style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-gray-600 font-light leading-relaxed"
                  style={{ fontFamily: 'Lato, sans-serif' }}
                >
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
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
                WHERE LUXURY<br />MEETS NATURE
              </h2>
              <div className="w-24 h-px bg-[#455441] mb-8" />
              <p
                className="text-lg font-light text-gray-700 leading-relaxed mb-6"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                Duma Manzi Eco Lodge & Spa is a sanctuary where modern luxury harmonizes with pristine wilderness.
                Our commitment to sustainable tourism has earned us recognition as a 2025 Safari Awards Finalist
                in the Best Ecologically Responsible Safari Property category.
              </p>
              <p
                className="text-lg font-light text-gray-700 leading-relaxed mb-8"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                Experience the perfect blend of comfort and conservation in the heart of KwaZulu-Natal's
                breathtaking landscapes.
              </p>
              <Button href="/about" variant="primary" size="md">
                Learn More
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-96 md:h-full"
            >
              <img
                src={getStorageFileUrl('DM-6.jpeg')}
                alt="Duma Manzi Eco Lodge"
                className="w-full h-full object-cover rounded-sm"
              />
            </motion.div>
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
      <section
        className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
        style={{
          backgroundImage: `url(${getStorageFileUrl('20230826-Reception-185-scaled.jpg')})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2
              className="text-4xl md:text-6xl font-thin tracking-widest text-white mb-6"
              style={{ fontFamily: 'Helvetica Neue, Helvetica, sans-serif' }}
            >
              BEGIN YOUR JOURNEY
            </h2>
            <p
              className="text-xl font-light text-white/90 mb-12"
              style={{ fontFamily: 'Lato, sans-serif' }}
            >
              Discover the perfect escape in the heart of South Africa's wilderness
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" variant="outline" size="lg">
                Book Your Stay
              </Button>
              <Button href="/lodges" variant="outline" size="lg">
                View Lodges
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
