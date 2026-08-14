'use client';

import { motion } from 'framer-motion';
import { profileData } from '@/app/data/profileData';

export default function Skills() {
  const categories = {
    frontend: 'Frontend',
    backend: 'Backend',
    design: 'Design',
    other: 'Other'
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'frontend':
        return 'bg-blue-500 dark:bg-blue-400';
      case 'backend':
        return 'bg-green-500 dark:bg-green-400';
      case 'design':
        return 'bg-purple-500 dark:bg-purple-400';
      default:
        return 'bg-orange-500 dark:bg-orange-400';
    }
  };

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(categories).map(([key, label]) => {
              const skills = profileData.skills.filter(s => s.category === key);
              if (skills.length === 0) return null;
              
              return (
                <div key={key} className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                    {label}
                  </h3>
                  <div className="space-y-4">
                    {skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-700 dark:text-gray-300">{skill.name}</span>
                          <span className="text-gray-500 dark:text-gray-400">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            transition={{ duration: 1, delay: 0.2 }}
                            viewport={{ once: true }}
                            className={`h-2.5 rounded-full ${getCategoryColor(skill.category)}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}