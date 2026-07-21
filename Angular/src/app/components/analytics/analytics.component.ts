import { Component, computed, inject } from '@angular/core';
import { CourseService } from '../../services/course.service';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-analytics',
  standalone: true,
  template: `
    <div class="analytics-page fade-in">
      <div class="page-header">
        <h1 class="page-title">Portal Analytics & Insights</h1>
        <p class="page-subtitle">Real-time aggregate data computed via Angular Signals (Hands-On 9)</p>
      </div>

      <div class="grid-2 mb-3">
        <!-- Department Distribution -->
        <div class="card">
          <h3 class="mb-3">Department Enrollment Breakdown</h3>
          <div class="dept-stats-list">
            @for (item of departmentBreakdown(); track item.dept) {
              <div class="dept-bar-item mb-3">
                <div class="flex-between mb-1">
                  <span class="font-bold">{{ item.dept }}</span>
                  <span class="badge badge-info">{{ item.count }} Students ({{ item.percentage }}%)</span>
                </div>
                <div class="bar-bg">
                  <div class="bar-fill" [style.width.%]="item.percentage"></div>
                </div>
              </div>
            }
          </div>
        </div>

        <!-- Academic Standing Distribution -->
        <div class="card">
          <h3 class="mb-3">Academic GPA Honors Breakdown</h3>
          <div class="honors-list">
            <div class="honor-card card p-3 mb-2 bg-gold">
              <div class="flex-between">
                <div>
                  <h4 style="color: #92400e;">Summa Cum Laude (GPA ≥ 3.9)</h4>
                  <p class="text-muted" style="font-size: 0.8rem;">Highest Academic Distinction</p>
                </div>
                <span class="honor-count">{{ honorBreakdown().summa }}</span>
              </div>
            </div>

            <div class="honor-card card p-3 mb-2 bg-green">
              <div class="flex-between">
                <div>
                  <h4 style="color: #065f46;">⭐ Cum Laude (GPA ≥ 3.5)</h4>
                  <p class="text-muted" style="font-size: 0.8rem;">Dean's Honor Roll</p>
                </div>
                <span class="honor-count">{{ honorBreakdown().cumLaude }}</span>
              </div>
            </div>

            <div class="honor-card card p-3 mb-2 bg-orange">
              <div class="flex-between">
                <div>
                  <h4 style="color: #c2410c;">📘 Satisfactory Standing (GPA 2.5 - 3.49)</h4>
                  <p class="text-muted" style="font-size: 0.8rem;">Regular Academic Progress</p>
                </div>
                <span class="honor-count">{{ honorBreakdown().satisfactory }}</span>
              </div>
            </div>

            <div class="honor-card card p-3 bg-red">
              <div class="flex-between">
                <div>
                  <h4 style="color: #991b1b;">⚠️ Academic Probation (GPA < 2.5)</h4>
                  <p class="text-muted" style="font-size: 0.8rem;">Requires Academic Counseling</p>
                </div>
                <span class="honor-count">{{ honorBreakdown().probation }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .analytics-page {
      max-width: 1100px;
      margin: 0 auto;
    }
    .bar-bg {
      height: 10px;
      background-color: var(--border-color);
      border-radius: 999px;
      overflow: hidden;
    }
    .bar-fill {
      height: 100%;
      background: linear-gradient(90deg, #f97316, #fb923c);
      transition: width 0.4s ease-out;
    }
    .bg-gold { background-color: var(--warning-light); border-color: var(--warning); }
    .bg-green { background-color: var(--success-light); border-color: var(--success); }
    .bg-orange { background-color: var(--primary-light); border-color: var(--primary); }
    .bg-red { background-color: var(--danger-light); border-color: var(--danger); }
    .honor-count {
      font-size: 1.75rem;
      font-weight: 800;
      color: var(--text-main);
    }
  `]
})
export class AnalyticsComponent {
  studentService = inject(StudentService);
  courseService = inject(CourseService);

  departmentBreakdown = computed(() => {
    const counts = this.studentService.departmentCounts();
    const total = this.studentService.totalStudents() || 1;
    return Object.entries(counts).map(([dept, count]) => ({
      dept,
      count,
      percentage: Math.round((count / total) * 100)
    }));
  });

  honorBreakdown = computed(() => {
    const students = this.studentService.students();
    return {
      summa: students.filter(s => s.gpa >= 3.9).length,
      cumLaude: students.filter(s => s.gpa >= 3.5 && s.gpa < 3.9).length,
      satisfactory: students.filter(s => s.gpa >= 2.5 && s.gpa < 3.5).length,
      probation: students.filter(s => s.gpa < 2.5).length
    };
  });
}
