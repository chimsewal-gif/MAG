'use client';

import { useEffect, useState } from 'react';
import { Users, Building, Globe, BookOpen } from 'lucide-react';

const StatsSection = () => {
  const stats = [
    { icon: Users, value: 5000, label: 'Members', suffix: '+' },
    { icon: Building, value: 120, label: 'Churches', suffix: '+' },
    { icon: Globe, value: 25, label: 'Communities', suffix: '+' },
    { icon: BookOpen, value: 50, label: 'Ministries', suffix: '+' },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-blue-700 to-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center text-white">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-white/10 rounded-full mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-4xl font-bold">
                  {stat.value.toLocaleString()}{stat.suffix}
                </div>
                <div className="text-sm text-blue-200 mt-1">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;