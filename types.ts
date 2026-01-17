export enum UserRole {
  STUDENT = 'student',
  INSTRUCTOR = 'instructor',
  ADMIN = 'admin',
  GUEST = 'guest'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  stats?: {
    coursesEnrolled?: number;
    completedCourses?: number;
    totalEarnings?: number;
    hoursLearned?: number;
    badges?: number;
    streak?: number;
  };
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Note {
  id: string;
  timestamp: number; // Seconds
  text: string;
  lessonId: string;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  avatar: string;
  text: string;
  date: string;
  likes: number;
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  instructorId: string;
  thumbnail: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  price: number;
  rating: number;
  students: number;
  description: string;
  sections: CourseSection[];
  isBestSeller?: boolean;
}

export interface CourseSection {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'quiz' | 'assignment';
  isCompleted?: boolean;
  videoUrl?: string;
  resources?: { name: string; type: 'pdf' | 'link' }[];
  quizData?: QuizQuestion[]; // For quiz type lessons
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
}

export interface Certificate {
  id: string;
  courseName: string;
  studentName: string;
  issueDate: string;
  instructorName: string;
  verificationCode: string;
}

export interface LiveSession {
  id: string;
  title: string;
  instructorName: string;
  date: string; // ISO string
  duration: string;
  status: 'upcoming' | 'live' | 'ended';
  platform: 'Zoom' | 'Meet' | 'In-App';
}

export interface AnalyticsData {
  name: string;
  value: number;
}