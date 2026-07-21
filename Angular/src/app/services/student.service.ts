import { Injectable, computed, inject, signal } from '@angular/core';
import { Department, Student, StudentStatus } from '../models/student.model';
import { NotificationService } from './notification.service';

const INITIAL_STUDENTS: Student[] = [
  {
    id: 101,
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@university.edu',
    department: 'Computer Science',
    gpa: 3.92,
    enrollmentDate: '2023-09-01',
    status: 'Active',
    bio: 'Specializing in Distributed Systems & AI Algorithms. Lead researcher for Undergraduate CS Lab.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    enrolledCourseIds: [1, 3, 5],
    creditsEarned: 78,
    phone: '+1 (555) 234-5678'
  },
  {
    id: 102,
    name: 'Marcus Vance',
    email: 'marcus.vance@university.edu',
    department: 'Data Science',
    gpa: 3.75,
    enrollmentDate: '2023-09-01',
    status: 'Active',
    bio: 'Passionate about Deep Learning and Big Data analytics. Intern at TechCorp analytics division.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    enrolledCourseIds: [2, 4],
    creditsEarned: 64,
    phone: '+1 (555) 345-6789'
  },
  {
    id: 103,
    name: 'Elena Rostova',
    email: 'elena.rostova@university.edu',
    department: 'Cybersecurity',
    gpa: 3.45,
    enrollmentDate: '2024-01-15',
    status: 'Active',
    bio: 'Ethical hacker and network defense enthusiast. Vice President of Cybersecurity Club.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    enrolledCourseIds: [1, 4, 6],
    creditsEarned: 42,
    phone: '+1 (555) 456-7890'
  },
  {
    id: 104,
    name: 'David Chen',
    email: 'david.chen@university.edu',
    department: 'Software Engineering',
    gpa: 3.88,
    enrollmentDate: '2022-09-01',
    status: 'Active',
    bio: 'Full-stack web architect specializing in Angular 20 and Microservices.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    enrolledCourseIds: [1, 2, 3],
    creditsEarned: 96,
    phone: '+1 (555) 567-8901'
  },
  {
    id: 105,
    name: 'Aisha Patel',
    email: 'aisha.patel@university.edu',
    department: 'Artificial Intelligence',
    gpa: 3.98,
    enrollmentDate: '2023-09-01',
    status: 'Active',
    bio: 'Focusing on Natural Language Processing and Computer Vision applications.',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
    enrolledCourseIds: [3, 5],
    creditsEarned: 70,
    phone: '+1 (555) 678-9012'
  },
  {
    id: 106,
    name: 'Liam O\'Connor',
    email: 'liam.oconnor@university.edu',
    department: 'Computer Science',
    gpa: 2.40,
    enrollmentDate: '2024-01-15',
    status: 'Probation',
    bio: 'Exploring game engines and graphics rendering pipelines.',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
    enrolledCourseIds: [1],
    creditsEarned: 24,
    phone: '+1 (555) 789-0123'
  }
];

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private notificationService = inject(NotificationService);

  // Writable Signals State
  private studentsSignal = signal<Student[]>(INITIAL_STUDENTS);
  searchQuery = signal<string>('');
  selectedDepartment = signal<string>('All');
  selectedStatus = signal<string>('All');

  // Readonly Signal exposed to components
  students = this.studentsSignal.asReadonly();

  // Computed Signals
  filteredStudents = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const dept = this.selectedDepartment();
    const status = this.selectedStatus();

    return this.studentsSignal().filter(student => {
      const matchesSearch = !query ||
        student.name.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.department.toLowerCase().includes(query);

      const matchesDept = dept === 'All' || student.department === dept;
      const matchesStatus = status === 'All' || student.status === status;

      return matchesSearch && matchesDept && matchesStatus;
    });
  });

  totalStudents = computed(() => this.studentsSignal().length);

  averageGpa = computed(() => {
    const list = this.studentsSignal();
    if (list.length === 0) return '0.00';
    const sum = list.reduce((acc, s) => acc + s.gpa, 0);
    return (sum / list.length).toFixed(2);
  });

  honorRollCount = computed(() => {
    return this.studentsSignal().filter(s => s.gpa >= 3.5).length;
  });

  departmentCounts = computed(() => {
    const counts: Record<string, number> = {};
    for (const student of this.studentsSignal()) {
      counts[student.department] = (counts[student.department] || 0) + 1;
    }
    return counts;
  });

  // Actions / Mutations
  getStudentById(id: number): Student | undefined {
    return this.studentsSignal().find(s => s.id === id);
  }

  addStudent(studentData: Omit<Student, 'id' | 'enrolledCourseIds' | 'avatarUrl'>): Student {
    const newId = Math.max(...this.studentsSignal().map(s => s.id), 100) + 1;
    const newStudent: Student = {
      ...studentData,
      id: newId,
      enrolledCourseIds: [],
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(studentData.name)}`
    };

    this.studentsSignal.update(current => [newStudent, ...current]);
    this.notificationService.showSuccess('Student Added', `${newStudent.name} registered successfully with ID #${newStudent.id}.`);
    return newStudent;
  }

  updateStudent(id: number, updatedFields: Partial<Student>): boolean {
    let updated = false;
    this.studentsSignal.update(current => {
      return current.map(s => {
        if (s.id === id) {
          updated = true;
          return { ...s, ...updatedFields };
        }
        return s;
      });
    });

    if (updated) {
      this.notificationService.showSuccess('Student Updated', `Student ID #${id} details saved.`);
    }
    return updated;
  }

  updateStudentStatus(id: number, status: StudentStatus) {
    this.updateStudent(id, { status });
  }

  deleteStudent(id: number): boolean {
    const student = this.getStudentById(id);
    if (!student) return false;

    this.studentsSignal.update(current => current.filter(s => s.id !== id));
    this.notificationService.showWarning('Student Removed', `Student ${student.name} (#${id}) has been removed.`);
    return true;
  }

  enrollInCourse(studentId: number, courseId: number): boolean {
    const student = this.getStudentById(studentId);
    if (!student) return false;

    if (student.enrolledCourseIds.includes(courseId)) {
      this.notificationService.showInfo('Already Enrolled', `${student.name} is already enrolled in this course.`);
      return false;
    }

    const updatedCourses = [...student.enrolledCourseIds, courseId];
    this.updateStudent(studentId, { enrolledCourseIds: updatedCourses });
    return true;
  }

  dropCourse(studentId: number, courseId: number): boolean {
    const student = this.getStudentById(studentId);
    if (!student) return false;

    const updatedCourses = student.enrolledCourseIds.filter(id => id !== courseId);
    this.updateStudent(studentId, { enrolledCourseIds: updatedCourses });
    return true;
  }

  unenrollFromCourse(studentId: number, courseId: number): boolean {
    return this.dropCourse(studentId, courseId);
  }
}
