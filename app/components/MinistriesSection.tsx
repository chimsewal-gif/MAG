'use client';

import { Users, Music, Heart, BookOpen, PenTool, Shield } from 'lucide-react';

const MinistriesSection = () => {
  const ministries = [
    {
      id: '1',
      name: 'Youth Ministry',
      description: 'Empowering young people to discover their purpose and walk in faith through Bible study, worship, and fellowship.',
      icon: Users,
      leader: 'Pastor David Banda',
      meetingDay: 'Every Friday',
      meetingTime: '6:00 PM - 8:00 PM',
    },
    {
      id: '2',
      name: 'Women\'s Ministry',
      description: 'Creating a supportive community for women to grow spiritually, build friendships, and serve together.',
      icon: Heart,
      leader: 'Mrs. Grace Mwale',
      meetingDay: 'Every Saturday',
      meetingTime: '9:00 AM - 12:00 PM',
    },
    {
      id: '3',
      name: 'Worship Team',
      description: 'Leading the congregation into the presence of God through music, song, and creative arts.',
      icon: Music,
      leader: 'Mr. Peter Chilima',
      meetingDay: 'Every Wednesday',
      meetingTime: '6:00 PM - 8:30 PM',
    },
    {
      id: '4',
      name: 'Bible Study',
      description: 'Deep dive into God\'s Word with verse-by-verse teaching and practical application for daily living.',
      icon: BookOpen,
      leader: 'Pastor John Banda',
      meetingDay: 'Every Tuesday',
      meetingTime: '7:00 PM - 9:00 PM',
    },
    {
      id: '5',
      name: 'Royal Rangers',
      description: 'Discipling boys for Christ through outdoor activities, Bible study, and leadership development.',
      icon: Shield,
      leader: 'Mr. Michael Kazembe',
      meetingDay: 'Every Saturday',
      meetingTime: '10:00 AM - 2:00 PM',
    },
    {
      id: '6',
      name: 'Media Ministry',
      description: 'Using technology to spread the gospel through live streaming, social media, and creative content.',
      icon: PenTool,
      leader: 'Mr. Thomas Nyirenda',
      meetingDay: 'Every Sunday',
      meetingTime: '8:00 AM - 1:00 PM',
    },
  ];

  return (
    <section id="ministries" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
            Our Ministries
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Find Your Place of Service
          </h2>
          <p className="text-gray-600">
            Explore our ministries and discover where you can use your gifts to serve the body of Christ.
          </p>
        </div>

        {/* Ministries Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ministries.map((ministry) => {
            const IconComponent = ministry.icon;
            return (
              <div
                key={ministry.id}
                className="bg-gray-50 rounded-xl p-6 hover:bg-blue-50 transition-all duration-300 group cursor-pointer border border-transparent hover:border-blue-200"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors">
                    <IconComponent className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                      {ministry.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-3">
                      {ministry.description}
                    </p>
                    
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <div className="grid grid-cols-2 gap-1 text-xs text-gray-500">
                        <span className="font-medium text-gray-700">Leader:</span>
                        <span>{ministry.leader}</span>
                        <span className="font-medium text-gray-700">When:</span>
                        <span>{ministry.meetingDay}</span>
                        <span className="font-medium text-gray-700">Time:</span>
                        <span>{ministry.meetingTime}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MinistriesSection;