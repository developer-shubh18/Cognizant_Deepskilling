import { Department } from './student.model';

export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Course {
  id: number;
  code: string;
  title: string;
  name?: string;
  department: Department;
  credits: number;
  instructor: string;
  capacity: number;
  enrolledCount: number;
  description: string;
  level: CourseLevel;
  schedule: string;
  gradeStatus?: 'passed' | 'failed' | 'pending';
}

export interface EnrollmentRecord {
  id: number;
  studentId: number;
  courseId: number;
  enrolledAt: string;
  grade?: string;
}
