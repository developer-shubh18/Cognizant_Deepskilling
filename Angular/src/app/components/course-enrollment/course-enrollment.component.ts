import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CourseService } from '../../services/course.service';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-course-enrollment',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="enrollment-page fade-in">
      <div class="page-header">
        <h1 class="page-title">Course Enrollment Portal</h1>
        <p class="page-subtitle">Real-time signal-driven enrollment processing and seat reservation</p>
      </div>

      <div class="grid-2 mb-3">
        <!-- Enrollment Action Form -->
        <div class="card">
          <h3 class="mb-3">Reserve Seats / Enroll Student</h3>

          <div class="form-group">
            <label class="form-label">Select Student Record <span class="required">*</span></label>
            <select [ngModel]="selectedStudentId()" (ngModelChange)="selectedStudentId.set(+$event)" class="form-select">
              <option [value]="0" disabled>-- Select Student --</option>
              @for (student of studentService.students(); track student.id) {
                <option [value]="student.id">
                  {{ student.name }} ({{ student.department }} - GPA {{ student.gpa }})
                </option>
              }
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Select Target Course <span class="required">*</span></label>
            <select [ngModel]="selectedCourseId()" (ngModelChange)="selectedCourseId.set(+$event)" class="form-select">
              <option [value]="0" disabled>-- Select Course --</option>
              @for (course of courseService.courses(); track course.id) {
                <option [value]="course.id" [disabled]="course.enrolledCount >= course.capacity">
                  {{ course.code }} - {{ course.title }} ({{ course.enrolledCount }}/{{ course.capacity }} seats)
                </option>
              }
            </select>
          </div>

          @if (activeStudent(); as s) {
            @if (activeCourse(); as c) {
              <div class="enrollment-preview card p-3 mb-3 bg-light">
                <h4>Preview Enrollment Details:</h4>
                <p>👤 <strong>Student:</strong> {{ s.name }} (Current Enrolled: {{ s.enrolledCourseIds.length }} courses)</p>
                <p>📘 <strong>Course:</strong> {{ c.code }} - {{ c.title }} ({{ c.credits }} Credits)</p>
                <p>⏱️ <strong>Schedule:</strong> {{ c.schedule }}</p>
              </div>
            }
          }

          <button 
            (click)="onEnrollSubmit()" 
            [disabled]="!selectedStudentId() || !selectedCourseId()" 
            class="btn btn-primary btn-lg w-100">
            ⚡ Complete Enrollment
          </button>
        </div>

        <!-- System Enrollment Live Monitor -->
        <div class="card">
          <h3 class="mb-3">Live Enrollment Matrix</h3>
          
          <div class="stat-pills grid-2 mb-3">
            <div class="stat-pill card p-2 text-center">
              <span class="stat-label">Total Enrolled Seats</span>
              <span class="stat-value">{{ courseService.totalEnrolledSeats() }} Seats</span>
            </div>
            <div class="stat-pill card p-2 text-center">
              <span class="stat-label">Active Students</span>
              <span class="stat-value">{{ studentService.totalStudents() }} Students</span>
            </div>
          </div>

          <div class="course-status-list">
            @for (course of courseService.courses(); track course.id) {
              <div class="course-status-item p-2 mb-2 border-bottom">
                <div class="flex-between">
                  <span class="font-bold">{{ course.code }}: {{ course.title }}</span>
                  <span class="badge" [class.badge-danger]="course.enrolledCount >= course.capacity" [class.badge-success]="course.enrolledCount < course.capacity">
                    {{ course.enrolledCount }} / {{ course.capacity }}
                  </span>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .enrollment-page {
      max-width: 1100px;
      margin: 0 auto;
    }
    .w-100 { width: 100%; }
    .bg-light { background-color: var(--primary-light); }
    .stat-label { font-size: 0.75rem; color: var(--text-muted); display: block; }
    .stat-value { font-size: 1.25rem; font-weight: 800; color: var(--text-main); }
    .border-bottom { border-bottom: 1px solid var(--border-color); }
    .required { color: var(--danger); }
  `]
})
export class CourseEnrollmentComponent {
  studentService = inject(StudentService);
  courseService = inject(CourseService);

  selectedStudentId = signal<number>(0);
  selectedCourseId = signal<number>(0);

  activeStudent = computed(() => this.studentService.getStudentById(this.selectedStudentId()));
  activeCourse = computed(() => this.courseService.getCourseById(this.selectedCourseId()));

  onEnrollSubmit() {
    const sId = this.selectedStudentId();
    const cId = this.selectedCourseId();

    if (!sId || !cId) return;

    const enrolled = this.studentService.enrollInCourse(sId, cId);
    if (enrolled) {
      this.courseService.incrementEnrollment(cId);
    }
  }
}
