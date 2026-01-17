import { Course, User, UserRole, Notification, Certificate, LiveSession } from '../types';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Alex Johnson',
  email: 'alex@eduvarse.com',
  role: UserRole.STUDENT,
  avatar: 'https://picsum.photos/200/200',
  bio: 'Aspiring Full Stack Developer',
  stats: {
    coursesEnrolled: 4,
    completedCourses: 2,
    hoursLearned: 24,
    badges: 3,
    streak: 12
  }
};

export const MOCK_INSTRUCTOR: User = {
  id: 'i1',
  name: 'Dr. Sarah Smith',
  email: 'sarah@eduvarse.com',
  role: UserRole.INSTRUCTOR,
  avatar: 'https://picsum.photos/201/201',
  stats: {
    totalEarnings: 15400,
    coursesEnrolled: 1542, // Total students
  }
};

export const MOCK_ADMIN: User = {
  id: 'a1',
  name: 'Super Admin',
  email: 'admin@eduvarse.com',
  role: UserRole.ADMIN,
  avatar: 'https://picsum.photos/202/202'
};

export const COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Complete React Developer Course 2024',
    instructor: 'Dr. Sarah Smith',
    instructorId: 'i1',
    thumbnail: 'https://picsum.photos/600/400?random=1',
    category: 'Development',
    level: 'Beginner',
    price: 49.99,
    rating: 4.8,
    students: 12050,
    isBestSeller: true,
    description: 'Learn React from scratch including Hooks, Redux, and more.',
    sections: [
      {
        id: 's1',
        title: 'Introduction',
        lessons: [
          { id: 'l1', title: 'Welcome to the Course', duration: '5:00', type: 'video', isCompleted: true },
          { id: 'l2', title: 'Setup Environment', duration: '15:00', type: 'video', isCompleted: true },
        ]
      },
      {
        id: 's2',
        title: 'React Basics',
        lessons: [
          { id: 'l3', title: 'Components & Props', duration: '20:00', type: 'video', isCompleted: false },
          { id: 'l4', title: 'State & Events', duration: '25:00', type: 'video' },
          { id: 'l6', title: 'Project: Build a Counter', duration: '45:00', type: 'assignment' },
          { id: 'l5', title: 'Basics Quiz', duration: '10:00', type: 'quiz' },
        ]
      }
    ]
  },
  {
    id: 'c2',
    title: 'Advanced Machine Learning with Python',
    instructor: 'Prof. Alan Turing',
    instructorId: 'i2',
    thumbnail: 'https://picsum.photos/600/400?random=2',
    category: 'Data Science',
    level: 'Advanced',
    price: 89.99,
    rating: 4.9,
    students: 8500,
    description: 'Master ML algorithms and build real-world AI projects.',
    sections: []
  },
  {
    id: 'c3',
    title: 'Digital Marketing Masterclass',
    instructor: 'Emily White',
    instructorId: 'i3',
    thumbnail: 'https://picsum.photos/600/400?random=3',
    category: 'Marketing',
    level: 'Intermediate',
    price: 29.99,
    rating: 4.5,
    students: 23000,
    description: 'Grow your business with SEO, SEM, and Social Media Marketing.',
    sections: []
  },
  {
    id: 'c4',
    title: 'UI/UX Design Fundamentals',
    instructor: 'John Doe',
    instructorId: 'i4',
    thumbnail: 'https://picsum.photos/600/400?random=4',
    category: 'Design',
    level: 'Beginner',
    price: 39.99,
    rating: 4.7,
    students: 5600,
    description: 'Learn to design beautiful interfaces using Figma.',
    sections: []
  }
];

export const NOTIFICATIONS: Notification[] = [
  { id: 'n1', title: 'New Course Available', message: 'Advanced React patterns course is now live!', date: '2 hours ago', read: false },
  { id: 'n2', title: 'Assignment Graded', message: 'Your "React Basics" assignment has been graded.', date: '1 day ago', read: true },
  { id: 'n3', title: 'Live Class Reminder', message: 'Q&A Session starts in 30 minutes.', date: '2 days ago', read: true },
];

export const CERTIFICATES: Certificate[] = [
  {
    id: 'cert_001',
    courseName: 'Digital Marketing Masterclass',
    studentName: 'Alex Johnson',
    issueDate: '2023-10-15',
    instructorName: 'Emily White',
    verificationCode: 'EV-2023-DM-8821'
  },
  {
    id: 'cert_002',
    courseName: 'UI/UX Design Fundamentals',
    studentName: 'Alex Johnson',
    issueDate: '2023-12-20',
    instructorName: 'John Doe',
    verificationCode: 'EV-2023-UI-9901'
  }
];

export const LIVE_SESSIONS: LiveSession[] = [
  {
    id: 'live_1',
    title: 'React Hooks Deep Dive - Q&A',
    instructorName: 'Dr. Sarah Smith',
    date: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
    duration: '60 min',
    status: 'upcoming',
    platform: 'In-App'
  },
  {
    id: 'live_2',
    title: 'Machine Learning Trends 2024',
    instructorName: 'Prof. Alan Turing',
    date: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
    duration: '90 min',
    status: 'ended',
    platform: 'Zoom'
  }
];