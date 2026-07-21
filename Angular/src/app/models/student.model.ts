export type Department = 'Computer Science' | 'Data Science' | 'Software Engineering' | 'Cybersecurity' | 'Artificial Intelligence';

export type StudentStatus = 'Active' | 'On Leave' | 'Graduated' | 'Probation';

export interface Student {
  id: number;
  name: string;
  email: string;
  department: Department;
  gpa: number;
  enrollmentDate: string;
  status: StudentStatus;
  bio: string;
  avatarUrl: string;
  enrolledCourseIds: number[];
  phone?: string;
  creditsEarned?: number;
}
