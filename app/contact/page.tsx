'use client';
import { getStorageFileUrl } from '@/lib/storage';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import Button from '@/components/Button';
import { FiMail, FiPhone, FiMapPin, FiInstagram } from 'react-icons/fi';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        backgroundImage={getStorageFileUrl('IMG_3027.jpg')}
        title="CONTACT US"
        subtitle="Let's Start Planning Your Adventure"
        height="h-[60vh]"
      />

      {/* Contact Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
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
                GET IN TOUCH
              </h2>
              <div className="w-24 h-px bg-[#455441] mb-8" />
              <p
                className="text-lg font-light text-gray-700 leading-relaxed mb-12"
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                Whether you're planning a romantic getaway, a family adventure, or a dream wedding,
                our team is here to help make your vision a reality. Reach out to us and let's start
                planning your unforgettable experience at Duma Manzi.
              </p>

              <div className="space-y-8">
                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-gray-50">
                    <FiMail size={20} style={{ color: '#455441' }} />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-light tracking-wide mb-2"
                      style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                    >
                      Email
                    </h3>
                    <a
                      href="mailto:hello@dumamanzi.com"
                      className="text-gray-700 hover:text-[#455441] transition-colors font-light"
                      style={{ fontFamily: 'Lato, sans-serif' }}
                    >
                      hello@dumamanzi.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-gray-50">
                    <FiPhone size={20} style={{ color: '#455441' }} />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-light tracking-wide mb-2"
                      style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                    >
                      Phone
                    </h3>
                    <div className="space-y-1">
                      <div>
                        <a
                          href="https://wa.me/27823816079"
                          className="text-gray-700 hover:text-[#455441] transition-colors font-light"
                          style={{ fontFamily: 'Lato, sans-serif' }}
                        >
                          +27 82 381 6079 (WhatsApp)
                        </a>
                      </div>
                      <div>
                        <a
                          href="tel:+27826533475"
                          className="text-gray-700 hover:text-[#455441] transition-colors font-light"
                          style={{ fontFamily: 'Lato, sans-serif' }}
                        >
                          +27 82 653 3475
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-gray-50">
                    <FiMapPin size={20} style={{ color: '#455441' }} />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-light tracking-wide mb-2"
                      style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                    >
                      Location
                    </h3>
                    <p className="text-gray-700 font-light" style={{ fontFamily: 'Lato, sans-serif' }}>
                      D60 Richmond<br />
                      KwaZulu-Natal<br />
                      South Africa
                    </p>
                  </div>
                </div>

                {/* Social Media */}
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-gray-50">
                    <FiInstagram size={20} style={{ color: '#455441' }} />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-light tracking-wide mb-2"
                      style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                    >
                      Follow Us
                    </h3>
                    <div className="space-y-1">
                      <div>
                        <a
                          href="https://instagram.com/dumamanzi"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-700 hover:text-[#455441] transition-colors font-light"
                          style={{ fontFamily: 'Lato, sans-serif' }}
                        >
                          @dumamanzi
                        </a>
                      </div>
                      <div>
                        <a
                          href="https://instagram.com/theglassbarn_venue"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-700 hover:text-[#455441] transition-colors font-light"
                          style={{ fontFamily: 'Lato, sans-serif' }}
                        >
                          @theglassbarn_venue
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gray-50 p-8 md:p-12 rounded-sm"
            >
              <h3
                className="text-2xl font-light tracking-widest mb-8"
                style={{ color: '#455441', fontFamily: 'Helvetica Neue, Helvetica, sans-serif' }}
              >
                SEND US A MESSAGE
              </h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#455441] text-white p-6 rounded-sm text-center"
                >
                  <p className="text-lg font-light" style={{ fontFamily: 'Lato, sans-serif' }}>
                    Thank you for your message! We'll get back to you soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-light tracking-wide mb-2"
                      style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                    >
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-sm focus:outline-none focus:border-[#455441] transition-colors font-light"
                      style={{ fontFamily: 'Lato, sans-serif' }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-light tracking-wide mb-2"
                      style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-sm focus:outline-none focus:border-[#455441] transition-colors font-light"
                      style={{ fontFamily: 'Lato, sans-serif' }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-light tracking-wide mb-2"
                      style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                    >
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-sm focus:outline-none focus:border-[#455441] transition-colors font-light"
                      style={{ fontFamily: 'Lato, sans-serif' }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-light tracking-wide mb-2"
                      style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                    >
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-sm focus:outline-none focus:border-[#455441] transition-colors font-light"
                      style={{ fontFamily: 'Lato, sans-serif' }}
                    >
                      <option value="">Select a subject</option>
                      <option value="lodge-booking">Lodge Booking</option>
                      <option value="wedding-inquiry">Wedding Inquiry</option>
                      <option value="general-inquiry">General Inquiry</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-light tracking-wide mb-2"
                      style={{ color: '#455441', fontFamily: 'Lato, sans-serif' }}
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-sm focus:outline-none focus:border-[#455441] transition-colors font-light resize-none"
                      style={{ fontFamily: 'Lato, sans-serif' }}
                    />
                  </div>

                  <Button variant="primary" size="lg" className="w-full">
                    Send Message
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
