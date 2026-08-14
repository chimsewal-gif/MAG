'use client';

import { useState, useEffect } from 'react';
import { Play, Clock, User, ChevronRight } from 'lucide-react';

type Sermon = {
  id: string;
  title: string;
  preacher: string;
  date: string;
  duration: string;
  video_url?: string;
  audio_url?: string;
};

const SermonSection = () => {
  const [sermons, setSermons] = useState<Sermon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSermons = async () => {
      try {
        const response = await fetch('/api/sermons');
        const data = await response.json();
        setSermons(data);
      } catch (error) {
        console.error('Failed to fetch sermons:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSermons();
  }, []);

  if (loading) {
    return (
      <section id="sermons" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="animate-pulse">Loading sermons...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="sermons" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
            Recent Sermons
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Messages That Transform Lives
          </h2>
          <p className="text-gray-600">
            Listen to powerful messages from our pastors and guest speakers.
          </p>
        </div>

        {/* Sermons List */}
        {sermons.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No sermons available yet.
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-4">
            {sermons.map((sermon) => (
              <div
                key={sermon.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 p-6 flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-start space-x-4 flex-1">
                  <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors">
                    <Play className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                      {sermon.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 mt-1 text-sm text-gray-500">
                      <span className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>{sermon.preacher}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{sermon.duration}</span>
                      </span>
                      <span>
                        {new Date(sermon.date).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>
                </div>
                
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SermonSection;