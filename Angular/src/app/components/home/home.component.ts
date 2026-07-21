import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CourseService } from '../../services/course.service';
import { StudentService } from '../../services/student.service';

/**
 * Hands-On 1 & Hands-On 2: HomeComponent
 * Implements interpolation, property binding, event binding, two-way binding, ngOnInit, ngOnDestroy
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="home-page fade-in">
      <div class="page-header flex-between mb-3">
        <div>
          <h1 class="page-title">{{ portalName }}</h1>
          <p class="page-subtitle">Digital Nurture 5.0 - Student Course Management System</p>
        </div>
        <div class="flex-center gap-2">
          <button (click)="onEnrollClick()" [disabled]="!isPortalActive" class="btn btn-primary">
            Enroll Now
          </button>
        </div>
      </div>

      @if (message) {
        <div class="card p-2 mb-3 bg-light text-primary text-center font-bold">
          {{ message }}
        </div>
      }

      <!-- Stats Row (Hands-On 1 Task 2) -->
      <div class="grid-3 mb-3">
        <div class="card p-3 text-center">
          <div class="font-bold text-lg">{{ availableCoursesCount }}</div>
          <div class="text-muted">Courses Available</div>
        </div>
        <div class="card p-3 text-center">
          <div class="font-bold text-lg">3</div>
          <div class="text-muted">Enrolled</div>
        </div>
        <div class="card p-3 text-center">
          <div class="font-bold text-lg">3.8</div>
          <div class="text-muted">GPA</div>
        </div>
      </div>

      <!-- Search Box with Live Two-Way Binding (Hands-On 2 Task 1) -->
      <div class="card p-3 mb-3">
        <div class="form-group mb-2">
          <label class="form-label">Search Portal Courses (Two-Way [(ngModel)] Binding):</label>
          <input type="text" [(ngModel)]="searchTerm" placeholder="Type course search term..." class="form-control" />
        </div>
        <p class="text-muted mb-0">Searching for: <strong>{{ searchTerm }}</strong></p>
      </div>
    </div>
  `
})
export class HomeComponent implements OnInit, OnDestroy {
  portalName: string = 'Student Course Portal';
  isPortalActive: boolean = true;
  message: string = '';
  searchTerm: string = '';
  availableCoursesCount: number = 12;

  private courseService = inject(CourseService);

  ngOnInit(): void {
    this.availableCoursesCount = this.courseService.courses().length || 12;
    console.log('HomeComponent initialised — courses loaded');
  }

  ngOnDestroy(): void {
    console.log('HomeComponent destroyed');
  }

  onEnrollClick(): void {
    this.message = 'Enrollment opened!';
  }
}
