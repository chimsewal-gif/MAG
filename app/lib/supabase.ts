import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Type for your database
export type Database = {
  public: {
    Tables: {
      events: {
        Row: {
          id: string;
          title: string;
          description: string;
          date: string;
          time: string;
          location: string;
          category: string;
          created_at: string;
        };
        Insert: {
          title: string;
          description: string;
          date: string;
          time: string;
          location: string;
          category: string;
        };
        Update: {
          title?: string;
          description?: string;
          date?: string;
          time?: string;
          location?: string;
          category?: string;
        };
      };
      ministries: {
        Row: {
          id: string;
          name: string;
          description: string;
          leader: string;
          meeting_day: string;
          meeting_time: string;
          icon: string;
          created_at: string;
        };
        Insert: {
          name: string;
          description: string;
          leader: string;
          meeting_day: string;
          meeting_time: string;
          icon: string;
        };
        Update: {
          name?: string;
          description?: string;
          leader?: string;
          meeting_day?: string;
          meeting_time?: string;
          icon?: string;
        };
      };
      sermons: {
        Row: {
          id: string;
          title: string;
          preacher: string;
          date: string;
          duration: string;
          video_url?: string;
          audio_url?: string;
          created_at: string;
        };
        Insert: {
          title: string;
          preacher: string;
          date: string;
          duration: string;
          video_url?: string;
          audio_url?: string;
        };
        Update: {
          title?: string;
          preacher?: string;
          date?: string;
          duration?: string;
          video_url?: string;
          audio_url?: string;
        };
      };
    };
  };
};