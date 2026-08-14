export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  image?: string;
  category: 'youth' | 'women' | 'training' | 'convention' | 'community';
}

export interface Ministry {
  id: string;
  name: string;
  description: string;
  icon: string;
  meetingDay: string;
  meetingTime: string;
  leader: string;
}

export interface Sermon {
  id: string;
  title: string;
  preacher: string;
  date: string;
  duration: string;
  thumbnail?: string;
  videoUrl?: string;
  audioUrl?: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success';
  date: string;
}