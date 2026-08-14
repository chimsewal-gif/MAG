'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play,Church } from 'lucide-react';
import Link from 'next/link';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('/images/church-pattern.svg')] bg-repeat bg-center" />
      </div>

      {/* Animated Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-blue-500/20 backdrop-blur-sm rounded-full px-4 py-2 border border-blue-400/30">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm text-blue-100 font-medium">Live Service Today</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              <span className="block">Building Faith,</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-yellow-300">
                Transforming Lives
              </span>
            </h1>

            <p className="text-lg md:text-xl text-blue-100/90 max-w-lg">
              Join us in worship and community as we grow together in faith, hope, and love.
              Experience the presence of God in our midst.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="#events"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-blue-500/25"
              >
                <span>Join Our Services</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="#watch"
                className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 border border-white/20"
              >
                <Play className="w-5 h-5" />
                <span>Watch Live</span>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
              <div>
                <div className="text-3xl font-bold text-white">500+</div>
                <div className="text-sm text-blue-200">Members</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">15</div>
                <div className="text-sm text-blue-200">Ministries</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">20+</div>
                <div className="text-sm text-blue-200">Communities</div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Image/Video */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10">
                {/* Placeholder for image */}
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center p-8">
                    <Church className="w-24 h-24 text-white/40 mx-auto mb-4" />
                    <p className="text-white/60">Church Image Placeholder</p>
                  </div>
                </div>
              </div>
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 border border-white/30 group">
                  <Play className="w-10 h-10 text-white fill-white ml-1 group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;