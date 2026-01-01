'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiInstagram, FiMail, FiPhone } from 'react-icons/fi';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/lodges', label: 'Lodges' },
    { href: '/wedding', label: 'The Glass Barn' },
    { href: '/about', label: 'About Us' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-2xl font-light tracking-widest"
                style={{
                  color: isScrolled ? '#455441' : '#ffffff',
                  fontFamily: 'Helvetica Neue, Helvetica, sans-serif'
                }}
              >
                DUMA MANZI
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="relative group"
                  >
                    <span
                      className="text-sm font-light tracking-wide transition-colors"
                      style={{
                        color: isScrolled ? '#455441' : '#ffffff',
                        fontFamily: 'Lato, sans-serif'
                      }}
                    >
                      {link.label}
                    </span>
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ backgroundColor: '#455441' }}
                    />
                  </motion.div>
                </Link>
              ))}
            </div>

            {/* Social Icons - Desktop */}
            <div className="hidden md:flex items-center space-x-4">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://instagram.com/dumamanzi"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2"
                style={{ color: isScrolled ? '#455441' : '#ffffff' }}
              >
                <FiInstagram size={18} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="mailto:hello@dumamanzi.com"
                className="p-2"
                style={{ color: isScrolled ? '#455441' : '#ffffff' }}
              >
                <FiMail size={18} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://wa.me/27823816079"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2"
                style={{ color: isScrolled ? '#455441' : '#ffffff' }}
              >
                <FiPhone size={18} />
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2"
              style={{ color: isScrolled ? '#455441' : '#ffffff' }}
            >
              {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween' }}
            className="fixed inset-0 z-40 bg-white md:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full space-y-8">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-3xl font-light tracking-wide"
                    style={{
                      color: '#455441',
                      fontFamily: 'Lato, sans-serif'
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {/* Social Icons - Mobile */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex items-center space-x-6 pt-8"
              >
                <a
                  href="https://instagram.com/dumamanzi"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#455441' }}
                >
                  <FiInstagram size={24} />
                </a>
                <a
                  href="mailto:hello@dumamanzi.com"
                  style={{ color: '#455441' }}
                >
                  <FiMail size={24} />
                </a>
                <a
                  href="https://wa.me/27823816079"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#455441' }}
                >
                  <FiPhone size={24} />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
