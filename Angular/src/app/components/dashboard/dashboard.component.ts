import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CourseService } from '../../services/course.service';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="dashboard-page fade-in">
      <div class="page-header flex-between">
        <div>
          <h1 class="page-title">Portal Dashboard Overview</h1>
          <p class="page-subtitle">Welcome to Student Course Management System (Angular 20 Architecture)</p>
        </div>

        <div class="header-buttons flex-center gap-2">
          <a routerLink="/students/add-reactive" class="btn btn-primary">Register Student</a>
          <a routerLink="/enrollment" class="btn btn-outline">Enroll Course</a>
        </div>
      </div>

      <!-- KPI Metrics Cards Grid -->
      <div class="grid-4 mb-3">
        <div class="card metric-card">
          <div>
            <div class="metric-num">{{ studentService.totalStudents() }}</div>
            <div class="metric-label">Enrolled Students</div>
          </div>
        </div>

        <div class="card metric-card">
          <div>
            <div class="metric-num">{{ studentService.honorRollCount() }}</div>
            <div class="metric-label">Honor Roll Students</div>
          </div>
        </div>

        <div class="card metric-card">
          <div>
            <div class="metric-num">{{ studentService.averageGpa() }}</div>
            <div class="metric-label">Average Portal GPA</div>
          </div>
        </div>

        <div class="card metric-card">
          <div>
            <div class="metric-num">{{ courseService.totalCourses() }}</div>
            <div class="metric-label">Active Courses</div>
          </div>
        </div>
      </div>

      <div class="grid-2 mb-3">
        <!-- Recent Students Leaderboard -->
        <div class="card">
          <div class="flex-between mb-3">
            <h3>Top Performing Students</h3>
            <a routerLink="/students" class="btn btn-outline btn-sm">View All</a>
          </div>

          <div class="table-responsive">
            <table class="table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Department</th>
                  <th>GPA</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                @for (student of studentService.students(); track student.id) {
                  <tr>
                    <td>
                      <div class="flex-center gap-2" style="justify-content: flex-start;">
                        <img [src]="student.avatarUrl" [alt]="student.name" style="width: 32px; height: 32px; border-radius: 50%;" />
                        <div>
                          <div class="font-bold">{{ student.name }}</div>
                          <div class="text-muted" style="font-size: 0.75rem;">{{ student.email }}</div>
                        </div>
                      </div>
                    </td>
                    <td><span class="badge badge-info">{{ student.department }}</span></td>
                    <td><span class="font-bold">{{ student.gpa }}</span></td>
                    <td>
                      <a [routerLink]="['/students', student.id]" class="btn btn-outline btn-sm">View</a>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>

        <!-- Featured Courses & Quick Access -->
        <div class="card flex-column flex-between">
          <div>
            <h3 class="mb-3">High Demand Courses</h3>
            @for (course of courseService.courses(); track course.id) {
              <div class="course-mini-item p-2 mb-2 card">
                <div class="flex-between mb-1">
                  <span class="font-bold">{{ course.code }} - {{ course.title }}</span>
                  <span class="badge badge-primary">{{ course.level }}</span>
                </div>
                <div class="flex-between text-muted" style="font-size: 0.8rem;">
                  <span>👨‍🏫 {{ course.instructor }}</span>
                  <span>{{ course.enrolledCount }} / {{ course.capacity }} Enrolled</span>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .metric-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1.25rem;
    }
    .metric-icon {
      font-size: 1.8rem;
      background: transparent;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .metric-num {
      font-size: 1.5rem;
      font-weight: 800;
      color: var(--text-main);
      line-height: 1;
    }
    .metric-label {
      font-size: 0.75rem;
      color: var(--text-muted);
      font-weight: 600;
      margin-top: 0.2rem;
    }
    .flex-column {
      display: flex;
      flex-direction: column;
    }
  `]
})
export class DashboardComponent {
  studentService = inject(StudentService);
  courseService = inject(CourseService);
}
