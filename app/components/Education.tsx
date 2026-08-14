'use client';

import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { profileData } from '@/app/data/profileData';

export default function Education() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Education
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {profileData.education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start mb-4">
                  <GraduationCap className="w-8 h-8 text-blue-600 dark:text-blue-400 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {edu.institution}
                    </h3>
                    <p className="text-blue-600 dark:text-blue-400 font-medium">
                      {edu.degree}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400">{edu.field}</p>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-3">
                  {edu.startDate} - {edu.endDate}
                </p>
                {edu.description && (
                  <p className="text-gray-600 dark:text-gray-400">
                    {edu.description}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}