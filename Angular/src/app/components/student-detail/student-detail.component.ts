import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { GpaHighlightDirective } from '../../directives/gpa-highlight.directive';
import { Course } from '../../models/course.model';
import { Student } from '../../models/student.model';
import { GpaGradePipe } from '../../pipes/gpa-grade.pipe';
import { CourseService } from '../../services/course.service';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [RouterLink, GpaHighlightDirective, GpaGradePipe],
  template: `
    <div class="detail-page-container fade-in">
      @if (student(); as s) {
        <div class="page-header flex-between mb-3">
          <div>
            <a routerLink="/students" class="btn btn-outline btn-sm mb-2">← Back to Students</a>
            <h1 class="page-title">{{ s.name }}</h1>
            <p class="page-subtitle">Student ID: #{{ s.id }} | Registered {{ s.enrollmentDate }}</p>
          </div>

          <div class="flex-center gap-2">
            <button (click)="onDelete()" class="btn btn-danger btn-sm">
              🗑️ Delete Record
            </button>
          </div>
        </div>

        <div class="grid-3 mb-3">
          <!-- Profile Card -->
          <div class="card profile-info-card">
            <div class="profile-header flex-center">
              <img [src]="s.avatarUrl" [alt]="s.name" class="profile-avatar" />
              <h3 class="mt-2">{{ s.name }}</h3>
              <p class="text-muted">{{ s.email }}</p>
              <span class="badge mt-1 badge-primary">{{ s.status }}</span>
            </div>

            <div class="profile-details mt-3 pt-3 border-top">
              <div class="detail-row flex-between mb-1">
                <span class="text-muted">Department:</span>
                <span class="font-bold">{{ s.department }}</span>
              </div>
              <div class="detail-row flex-between mb-1">
                <span class="text-muted">Phone Contact:</span>
                <span>{{ s.phone || 'N/A' }}</span>
              </div>
              <div class="detail-row flex-between mb-1">
                <span class="text-muted">Credits Earned:</span>
                <span class="font-bold">{{ s.creditsEarned || 0 }} Credits</span>
              </div>
              <div class="detail-row flex-between">
                <span class="text-muted">GPA Grade:</span>
                <span [appGpaHighlight]="s.gpa">{{ s.gpa | gpaGrade }}</span>
              </div>
            </div>
          </div>

          <!-- Academic Bio & Status -->
          <div class="card grid-span-2">
            <h3 class="mb-2">📖 Academic Profile & Notes</h3>
            <p class="bio-text mb-3">{{ s.bio }}</p>

            <h3 class="mb-2">📚 Enrolled Course Catalog</h3>
            <div class="enrolled-courses-list">
              @for (course of enrolledCourses(); track course.id) {
                <div class="enrolled-course-item card flex-between mb-2">
                  <div>
                    <div class="flex-center gap-1 mb-1" style="justify-content: flex-start;">
                      <span class="badge badge-info">{{ course.code }}</span>
                      <h4 style="margin: 0; font-size: 0.95rem;">{{ course.title }}</h4>
                    </div>
                    <span class="text-muted" style="font-size: 0.8rem;">👨‍🏫 Instructor: {{ course.instructor }} | Credits: {{ course.credits }}</span>
                  </div>
                  <button (click)="dropCourse(course.id)" class="btn btn-outline btn-sm btn-danger-hover">
                    Drop Course
                  </button>
                </div>
              } @empty {
                <div class="empty-enrollment p-3 text-center border-dashed">
                  <p class="text-muted">This student is not currently enrolled in any courses.</p>
                  <a routerLink="/enrollment" class="btn btn-primary btn-sm mt-2">Go to Course Enrollment Portal</a>
                </div>
              }
            </div>
          </div>
        </div>
      } @else {
        <div class="card text-center p-4">
          <h2>⚠️ Student Not Found</h2>
          <p class="text-muted mt-1">The student record you requested does not exist or was deleted.</p>
          <a routerLink="/students" class="btn btn-primary mt-3">Return to Student Directory</a>
        </div>
      }
    </div>
  `,
  styles: [`
    .detail-page-container {
      max-width: 1100px;
      margin: 0 auto;
    }

    .grid-span-2 {
      grid-column: span 2;
    }

    .profile-info-card {
      text-align: center;
    }

    .profile-avatar {
      width: 96px;
      height: 96px;
      border-radius: 50%;
      object-fit: cover;
      border: 3px solid var(--primary);
    }

    .profile-details {
      text-align: left;
      font-size: 0.875rem;
    }

    .bio-text {
      background-color: var(--primary-light);
      padding: 1rem;
      border-radius: var(--radius-md);
      font-size: 0.9rem;
      color: var(--text-main);
    }

    .enrolled-course-item {
      padding: 0.85rem 1rem;
    }

    .border-dashed {
      border: 2px dashed var(--border-color);
      border-radius: var(--radius-md);
    }

    .btn-danger-hover:hover {
      background-color: var(--danger-light);
      color: var(--danger-text);
      border-color: var(--danger);
    }

    @media (max-width: 768px) {
      .grid-span-2 {
        grid-column: span 1;
      }
    }
  `]
})
export class StudentDetailComponent implements OnInit {
  @Input() id!: string;

  studentService = inject(StudentService);
  courseService = inject(CourseService);
  router = inject(Router);

  student = signal<Student | undefined>(undefined);
  enrolledCourses = signal<Course[]>([]);

  ngOnInit() {
    this.loadStudent();
  }

  private loadStudent() {
    const studentId = Number(this.id);
    const found = this.studentService.getStudentById(studentId);
    this.student.set(found);

    if (found) {
      const courses = found.enrolledCourseIds
        .map(cId => this.courseService.getCourseById(cId))
        .filter((c): c is Course => c !== undefined);
      this.enrolledCourses.set(courses);
    }
  }

  dropCourse(courseId: number) {
    if (!this.student()) return;
    const sId = this.student()!.id;
    this.studentService.dropCourse(sId, courseId);
    this.courseService.decrementEnrollment(courseId);
    this.loadStudent();
  }

  onDelete() {
    if (!this.student()) return;
    if (confirm(`Are you sure you want to delete ${this.student()!.name}?`)) {
      this.studentService.deleteStudent(this.student()!.id);
      this.router.navigate(['/students']);
    }
  }
}
