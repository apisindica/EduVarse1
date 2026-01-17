import Dexie, { Table } from 'dexie';
import { User, Course, Notification, Certificate } from '../types';
import { COURSES, MOCK_USER, MOCK_INSTRUCTOR, NOTIFICATIONS, CERTIFICATES } from './mockData';

// Define the Database Schema
export class EduVarseDB extends Dexie {
  users!: Table<User, string>;
  courses!: Table<Course, string>;
  notifications!: Table<Notification, string>;
  certificates!: Table<Certificate, string>;
  // We can add tables for enrollments, lessons, etc.

  constructor() {
    super('EduVarseDB');
    
    // Define tables and indexes
    // Using (this as any) to bypass TypeScript errors where Dexie methods are not detected on the subclass instance
    (this as any).version(1).stores({
      users: 'id, email, role',
      courses: 'id, instructorId, category',
      notifications: 'id, read',
      certificates: 'id, studentName'
    });

    // Populate with mock data if empty (Seeding)
    (this as any).on('populate', () => {
      console.log("Seeding Database...");
      this.users.bulkAdd([MOCK_USER, MOCK_INSTRUCTOR]);
      this.courses.bulkAdd(COURSES);
      this.notifications.bulkAdd(NOTIFICATIONS);
      this.certificates.bulkAdd(CERTIFICATES);
    });
  }
}

export const db = new EduVarseDB();