import { Injectable, computed, inject, signal } from '@angular/core';
import { Course } from '../models/course.model';
import { NotificationService } from './notification.service';

const INITIAL_COURSES: Course[] = [
  {
    id: 1,
    code: 'CS-401',
    title: 'Advanced Angular 20 Architecture & Signals',
    department: 'Computer Science',
    credits: 4,
    instructor: 'Dr. Elizabeth Vance',
    capacity: 35,
    enrolledCount: 28,
    description: 'Master modern standalone components, signal reactivity, micro-frontends, and enterprise state management in Angular 20.',
    level: 'Advanced',
    schedule: 'Mon / Wed 10:00 AM - 11:30 AM'
  },
  {
    id: 2,
    code: 'DS-302',
    title: 'Machine Learning Pipelines & MLOps',
    department: 'Data Science',
    credits: 4,
    instructor: 'Prof. Alan Turing Jr.',
    capacity: 30,
    enrolledCount: 25,
    description: 'Practical model building with PyTorch, automated ML pipelines, model monitoring, and cloud deployment.',
    level: 'Intermediate',
    schedule: 'Tue / Thu 02:00 PM - 03:30 PM'
  },
  {
    id: 3,
    code: 'AI-505',
    title: 'Deep Learning & Neural Networks',
    department: 'Artificial Intelligence',
    credits: 3,
    instructor: 'Dr. Geoffrey Hinton Tech Chair',
    capacity: 25,
    enrolledCount: 24,
    description: 'Transformers, Large Language Models, Generative AI, and computer vision architectures.',
    level: 'Advanced',
    schedule: 'Mon / Fri 01:00 PM - 02:30 PM'
  },
  {
    id: 4,
    code: 'CY-204',
    title: 'Network Security & Penetration Testing',
    department: 'Cybersecurity',
    credits: 3,
    instructor: 'Prof. Robert Morris',
    capacity: 40,
    enrolledCount: 32,
    description: 'Hands-on vulnerability assessment, threat modeling, cryptography primitives, and ethical hacking.',
    level: 'Intermediate',
    schedule: 'Tue / Thu 09:00 AM - 10:30 AM'
  },
  {
    id: 5,
    code: 'SE-310',
    title: 'Cloud Native Microservices Architecture',
    department: 'Software Engineering',
    credits: 4,
    instructor: 'Dr. Martin Fowler',
    capacity: 30,
    enrolledCount: 22,
    description: 'Building resilient microservices using Docker, Kubernetes, gRPC, and event-driven streaming.',
    level: 'Intermediate',
    schedule: 'Wed / Fri 11:00 AM - 12:30 PM'
  },
  {
    id: 6,
    code: 'CS-101',
    title: 'Introduction to Algorithms & Data Structures',
    department: 'Computer Science',
    credits: 3,
    instructor: 'Prof. Donald Knuth Lab',
    capacity: 50,
    enrolledCount: 45,
    description: 'Foundational computer science algorithms, space/time complexity analysis, trees, graphs, and sorting.',
    level: 'Beginner',
    schedule: 'Mon / Wed 08:30 AM - 10:00 AM'
  }
];

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private notificationService = inject(NotificationService);

  private coursesSignal = signal<Course[]>(INITIAL_COURSES);
  selectedDepartment = signal<string>('All');
  selectedLevel = signal<string>('All');

  courses = this.coursesSignal.asReadonly();

  filteredCourses = computed(() => {
    const dept = this.selectedDepartment();
    const lvl = this.selectedLevel();

    return this.coursesSignal().filter(course => {
      const matchesDept = dept === 'All' || course.department === dept;
      const matchesLevel = lvl === 'All' || course.level === lvl;
      return matchesDept && matchesLevel;
    });
  });

  totalCourses = computed(() => this.coursesSignal().length);

  totalEnrolledSeats = computed(() => {
    return this.coursesSignal().reduce((sum, c) => sum + c.enrolledCount, 0);
  });

  getCourseById(id: number): Course | undefined {
    return this.coursesSignal().find(c => c.id === id);
  }

  incrementEnrollment(courseId: number): boolean {
    let success = false;
    this.coursesSignal.update(list => {
      return list.map(c => {
        if (c.id === courseId) {
          if (c.enrolledCount >= c.capacity) {
            this.notificationService.showError('Course Full', `Course ${c.code} has reached maximum capacity.`);
            return c;
          }
          success = true;
          return { ...c, enrolledCount: c.enrolledCount + 1 };
        }
        return c;
      });
    });
    return success;
  }

  decrementEnrollment(courseId: number): boolean {
    let success = false;
    this.coursesSignal.update(list => {
      return list.map(c => {
        if (c.id === courseId && c.enrolledCount > 0) {
          success = true;
          return { ...c, enrolledCount: c.enrolledCount - 1 };
        }
        return c;
      });
    });
    return success;
  }
}
