import { ProfileData } from '@/app/types';

export const profileData: ProfileData = {
  name: 'Lewin',
  title: 'Full Stack Developer & Weather Enthusiast',
  bio: 'Passionate about building innovative solutions with a focus on weather monitoring systems, IoT, and modern web applications. Currently working on smart weather station projects and exploring cloud technologies.',
  avatar: '/images/profile.jpg',
  
  contact: {
    email: 'lewin@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    linkedin: 'https://linkedin.com/in/lewin',
    github: 'https://github.com/lewin',
    twitter: 'https://twitter.com/lewin'
  },
  
  skills: [
    { name: 'TypeScript', level: 90, category: 'frontend' },
    { name: 'React/Next.js', level: 85, category: 'frontend' },
    { name: 'Node.js', level: 80, category: 'backend' },
    { name: 'Python/Django', level: 75, category: 'backend' },
    { name: 'Tailwind CSS', level: 90, category: 'design' },
    { name: 'PostgreSQL', level: 70, category: 'backend' },
    { name: 'IoT/Particle', level: 75, category: 'other' },
    { name: 'UI/UX Design', level: 65, category: 'design' },
    { name: 'Docker', level: 70, category: 'other' },
    { name: 'Git', level: 85, category: 'other' }
  ],
  
  experience: [
    {
      id: 1,
      company: 'Weather Tech Solutions',
      position: 'Lead Full Stack Developer',
      startDate: 'Jan 2023',
      endDate: 'Present',
      location: 'Remote',
      description: [
        'Architected and developed an end-to-end weather monitoring system using Particle Boron devices and cloud infrastructure',
        'Built real-time dashboards using Next.js and Django, processing data from 500+ weather stations',
        'Led a team of 5 developers, implementing CI/CD pipelines and improving deployment efficiency by 40%'
      ],
      technologies: ['Next.js', 'Django', 'PostgreSQL', 'Particle', 'AWS']
    },
    {
      id: 2,
      company: 'Tech Innovators Inc.',
      position: 'Software Engineer',
      startDate: 'Jun 2021',
      endDate: 'Dec 2022',
      location: 'New York, NY',
      description: [
        'Developed scalable microservices using Node.js and Express, handling 10M+ API requests monthly',
        'Implemented real-time data processing pipelines using WebSocket and Redis',
        'Collaborated with cross-functional teams to deliver 15+ client projects'
      ],
      technologies: ['Node.js', 'Express', 'React', 'MongoDB', 'Redis']
    },
    {
      id: 3,
      company: 'Startup Labs',
      position: 'Junior Developer',
      startDate: 'Jan 2020',
      endDate: 'May 2021',
      location: 'Austin, TX',
      description: [
        'Built responsive web applications using React and TypeScript',
        'Created RESTful APIs and integrated third-party services',
        'Participated in agile development and code review processes'
      ],
      technologies: ['React', 'TypeScript', 'FastAPI', 'SQLite']
    }
  ],
  
  education: [
    {
      id: 1,
      institution: 'Stanford University',
      degree: 'Master of Science',
      field: 'Computer Science',
      startDate: '2018',
      endDate: '2020',
      description: 'Focus on IoT systems, distributed computing, and machine learning applications'
    },
    {
      id: 2,
      institution: 'University of California, Berkeley',
      degree: 'Bachelor of Science',
      field: 'Computer Engineering',
      startDate: '2014',
      endDate: '2018',
      description: 'Specialized in embedded systems, wireless networks, and software engineering'
    }
  ],
  
  projects: [
    {
      id: 1,
      title: 'Smart Weather Station',
      description: 'A comprehensive weather monitoring system using Particle Boron and cloud integration with real-time analytics and historical data storage.',
      technologies: ['Particle', 'Next.js', 'Django', 'PostgreSQL', 'WebSocket'],
      github: 'https://github.com/lewin/weather-station',
      link: 'https://weather-station.example.com',
      featured: true
    },
    {
      id: 2,
      title: 'Real-Time Dashboard',
      description: 'Interactive dashboard for visualizing IoT sensor data with live updates, customizable widgets, and data export capabilities.',
      technologies: ['React', 'WebSocket', 'D3.js', 'Express', 'MongoDB'],
      github: 'https://github.com/lewin/dashboard',
      link: 'https://dashboard.example.com',
      featured: true
    },
    {
      id: 3,
      title: 'Weather API Gateway',
      description: 'High-performance API gateway for weather data aggregation from multiple sources with caching, rate limiting, and authentication.',
      technologies: ['Node.js', 'Redis', 'JWT', 'Docker', 'Nginx'],
      github: 'https://github.com/lewin/weather-api',
      link: 'https://api-weather.example.com',
      featured: false
    }
  ]
};