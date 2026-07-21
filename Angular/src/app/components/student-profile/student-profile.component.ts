import { Component, inject, OnInit } from '@angular/core';
import { Course } from '../../models/course.model';
import { Student } from '../../models/student.model';
import { CourseService } from '../../services/course.service';
import { EnrollmentService } from '../../services/enrollment.service';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-profile',
  standalone: true,
  template: `
    <div class="profile-page fade-in">
      <div class="page-header mb-3">
        <h1 class="page-title">Student Profile</h1>
        <p class="page-subtitle">View enrolled courses and academic standings (Hands-On 1 & 6)</p>
      </div>

      @if (student; as s) {
        <div class="card p-4 mb-3 flex-between">
          <div class="flex-center gap-3" style="justify-content: flex-start;">
            <img [src]="s.avatarUrl" [alt]="s.name" style="width: 72px; height: 72px; border-radius: 50%;" />
            <div>
              <h2>{{ s.name }}</h2>
              <p class="text-muted">{{ s.email }} | {{ s.department }}</p>
              <span class="badge badge-success">GPA: {{ s.gpa }}</span>
            </div>
          </div>
        </div>

        <div class="card p-3">
          <h3 class="mb-3">Enrolled Course Catalog</h3>
          <div class="enrolled-courses-list">
            @for (course of enrolledCourses; track course.id) {
              <div class="card p-2 mb-2 flex-between">
                <div>
                  <h4 class="mb-0">{{ course.code }} - {{ course.title }}</h4>
                  <span class="text-muted" style="font-size: 0.8rem;">Instructor: {{ course.instructor }} | Credits: {{ course.credits }}</span>
                </div>
                <button (click)="onUnenroll(course.id)" class="btn btn-outline btn-sm">Unenroll</button>
              </div>
            } @empty {
              <p class="text-muted">No courses currently enrolled.</p>
            }
          </div>
        </div>
      }
    </div>
  `
})
export class StudentProfileComponent implements OnInit {
  private studentService = inject(StudentService);
  private courseService = inject(CourseService);
  private enrollmentService = inject(EnrollmentService);

  student: Student | undefined;
  enrolledCourses: Course[] = [];

  ngOnInit(): void {
    const students = this.studentService.students();
    this.student = students.length > 0 ? students[0] : undefined;
    this.loadEnrolledCourses();
  }

  loadEnrolledCourses(): void {
    if (this.student) {
      const courseIds = this.student.enrolledCourseIds || [];
      this.enrolledCourses = courseIds
        .map(id => this.courseService.getCourseById(id))
        .filter((c): c is Course => c !== undefined);
    } else {
      this.enrolledCourses = this.enrollmentService.getEnrolledCourses();
    }
  }

  onUnenroll(courseId: number): void {
    this.enrollmentService.unenroll(courseId);
    if (this.student) {
      this.studentService.unenrollFromCourse(this.student.id, courseId);
      const students = this.studentService.students();
      this.student = students.find(s => s.id === this.student?.id) || students[0];
      this.loadEnrolledCourses();
    }
  }
}
