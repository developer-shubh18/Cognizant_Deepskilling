import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';
import { StudentService } from '../../services/student.service';
import { CourseCardComponent } from '../course-card/course-card.component';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [FormsModule, RouterLink, CourseCardComponent],
  template: `
    <div class="course-list-page fade-in">
      <div class="page-header flex-between mb-3">
        <div>
          <h1 class="page-title">Course Catalog</h1>
          <p class="page-subtitle">Explore curriculum courses and available capacity</p>
        </div>

        <a routerLink="/enrollment" class="btn btn-primary">
          Registration & Enrollment Portal
        </a>
      </div>

      <!-- Filters Bar -->
      <div class="card mb-3 p-3">
        <div class="filter-grid">
          <div class="form-group mb-0">
            <label class="form-label">Filter Department</label>
            <select 
              [ngModel]="courseService.selectedDepartment()" 
              (ngModelChange)="courseService.selectedDepartment.set($event)" 
              class="form-select">
              <option value="All">All Departments</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Data Science">Data Science</option>
              <option value="Software Engineering">Software Engineering</option>
              <option value="Cybersecurity">Cybersecurity</option>
              <option value="Artificial Intelligence">Artificial Intelligence</option>
            </select>
          </div>

          <div class="form-group mb-0">
            <label class="form-label">Filter Difficulty Level</label>
            <select 
              [ngModel]="courseService.selectedLevel()" 
              (ngModelChange)="courseService.selectedLevel.set($event)" 
              class="form-select">
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Selected Course Feedback (Hands-On 2 Task 3) -->
      @if (selectedCourseId) {
        <div class="card p-2 mb-3 bg-light text-center border-orange">
          <p class="font-bold mb-0">Selected Course ID for Enrollment: #{{ selectedCourseId }}</p>
        </div>
      }

      <!-- Courses Grid -->
      <div class="grid-3">
        @for (course of courseService.filteredCourses(); track trackByCourseId($index, course)) {
          <app-course-card 
            [course]="course" 
            (enrollRequested)="onEnroll($event)"
            (enrollClick)="onQuickEnroll($event)">
          </app-course-card>
        } @empty {
          <div class="card p-4 text-center grid-span-full">
            <h3>No Courses Found</h3>
            <p class="text-muted">No courses match the selected filters.</p>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .filter-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
    }
    .grid-span-full {
      grid-column: 1 / -1;
    }
    .border-orange {
      border: 1px solid var(--primary);
    }
  `]
})
export class CourseListComponent {
  courseService = inject(CourseService);
  studentService = inject(StudentService);
  selectedCourseId: number | null = null;

  trackByCourseId(index: number, course: Course): number {
    return course.id;
  }

  onEnroll(courseId: number): void {
    console.log('Enrolling in course:', courseId);
    this.selectedCourseId = courseId;
  }

  onQuickEnroll(courseId: number): void {
    this.selectedCourseId = courseId;
    const students = this.studentService.students();
    if (students.length > 0) {
      const firstStudent = students[0];
      const enrolled = this.studentService.enrollInCourse(firstStudent.id, courseId);
      if (enrolled) {
        this.courseService.incrementEnrollment(courseId);
      }
    }
  }
}
