'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';
import { profileData } from '@/app/data/profileData';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                {profileData.bio}
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                I'm passionate about building innovative solutions that solve real-world problems.
                My expertise spans across full-stack development, IoT systems, and cloud architecture.
              </p>
              <div className="space-y-3">
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                  <MapPin className="w-5 h-5 mr-3 text-blue-600 dark:text-blue-400" />
                  <span>{profileData.contact.location}</span>
                </div>
                <div className="flex items-center text-gray-700 dark:text-gray-300">
                  <Mail className="w-5 h-5 mr-3 text-blue-600 dark:text-blue-400" />
                  <span>{profileData.contact.email}</span>
                </div>
                {profileData.contact.phone && (
                  <div className="flex items-center text-gray-700 dark:text-gray-300">
                    <Phone className="w-5 h-5 mr-3 text-blue-600 dark:text-blue-400" />
                    <span>{profileData.contact.phone}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                What I Do
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-blue-600 dark:text-blue-400 text-2xl mr-3">💻</span>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Full Stack Development</h4>
                    <p className="text-gray-600 dark:text-gray-400">Building responsive web applications with modern technologies</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 dark:text-blue-400 text-2xl mr-3">🌤️</span>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">IoT & Weather Systems</h4>
                    <p className="text-gray-600 dark:text-gray-400">Creating smart monitoring solutions with embedded devices</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 dark:text-blue-400 text-2xl mr-3">☁️</span>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Cloud Architecture</h4>
                    <p className="text-gray-600 dark:text-gray-400">Designing scalable cloud infrastructure and microservices</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}