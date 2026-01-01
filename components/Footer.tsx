'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiInstagram, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#455441] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1">
            <h3 className="text-2xl font-light tracking-widest mb-4" style={{ fontFamily: 'Helvetica Neue, Helvetica, sans-serif' }}>
              DUMA MANZI
            </h3>
            <p className="text-sm font-light text-white/80 mb-4" style={{ fontFamily: 'Lato, sans-serif' }}>
              Eco Lodges & Wilderness Retreat
            </p>
            <p className="text-xs font-light text-white/60" style={{ fontFamily: 'Lato, sans-serif' }}>
              2025 Safari Awards Finalist - Best Ecologically Responsible Safari Property
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h4 className="text-sm font-normal tracking-wide mb-4" style={{ fontFamily: 'Lato, sans-serif' }}>
              EXPLORE
            </h4>
            <ul className="space-y-2">
              {['Home', 'Lodges', 'The Glass Barn', 'About Us', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    href={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-sm font-light text-white/80 hover:text-white transition-colors"
                    style={{ fontFamily: 'Lato, sans-serif' }}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1">
            <h4 className="text-sm font-normal tracking-wide mb-4" style={{ fontFamily: 'Lato, sans-serif' }}>
              CONTACT
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <FiMail className="mt-1 flex-shrink-0" size={16} />
                <a
                  href="mailto:hello@dumamanzi.com"
                  className="text-sm font-light text-white/80 hover:text-white transition-colors"
                  style={{ fontFamily: 'Lato, sans-serif' }}
                >
                  hello@dumamanzi.com
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <FiPhone className="mt-1 flex-shrink-0" size={16} />
                <div className="text-sm font-light text-white/80" style={{ fontFamily: 'Lato, sans-serif' }}>
                  <div>+27 82 381 6079</div>
                  <div>+27 82 653 3475</div>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <FiMapPin className="mt-1 flex-shrink-0" size={16} />
                <span className="text-sm font-light text-white/80" style={{ fontFamily: 'Lato, sans-serif' }}>
                  D60 Richmond<br />
                  KwaZulu-Natal<br />
                  South Africa
                </span>
              </li>
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div className="col-span-1">
            <h4 className="text-sm font-normal tracking-wide mb-4" style={{ fontFamily: 'Lato, sans-serif' }}>
              FOLLOW US
            </h4>
            <div className="flex space-x-4 mb-6">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://instagram.com/dumamanzi"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors"
              >
                <FiInstagram size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://instagram.com/theglassbarn_venue"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white transition-colors"
              >
                <FiInstagram size={20} />
              </motion.a>
            </div>
            <p className="text-xs font-light text-white/60 mb-2" style={{ fontFamily: 'Lato, sans-serif' }}>
              @dumamanzi<br />
              @theglassbarn_venue
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-xs font-light text-white/60" style={{ fontFamily: 'Lato, sans-serif' }}>
            <p>© {currentYear} Duma Manzi Eco Lodges. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
