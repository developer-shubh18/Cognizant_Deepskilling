import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GpaHighlightDirective } from '../../directives/gpa-highlight.directive';
import { HoverCardDirective } from '../../directives/hover-card.directive';
import { Student, StudentStatus } from '../../models/student.model';
import { GpaGradePipe } from '../../pipes/gpa-grade.pipe';

@Component({
  selector: 'app-student-card',
  standalone: true,
  imports: [RouterLink, GpaHighlightDirective, HoverCardDirective, GpaGradePipe],
  template: `
    <div class="student-card card" appHoverCard>
      <div class="card-header flex-between mb-2">
        <span class="badge" [class]="getStatusBadgeClass(student().status)">
          {{ student().status }}
        </span>
        <span class="student-id">ID: #{{ student().id }}</span>
      </div>

      <div class="student-profile-section">
        <img [src]="student().avatarUrl" [alt]="student().name" class="avatar-img" />
        <div class="student-meta">
          <h3 class="student-name">{{ student().name }}</h3>
          <p class="student-email">{{ student().email }}</p>
          <p class="student-dept">🏢 {{ student().department }}</p>
        </div>
      </div>

      <p class="student-bio">{{ student().bio }}</p>

      <div class="card-metrics-grid">
        <div class="metric-item">
          <span class="metric-label">GPA Score</span>
          <div>
            <span class="gpa-badge" [appGpaHighlight]="student().gpa">
              {{ student().gpa | gpaGrade: false }}
            </span>
          </div>
        </div>
        <div class="metric-item text-right">
          <span class="metric-label">Enrolled Courses</span>
          <span class="metric-value">{{ student().enrolledCourseIds.length }} Courses</span>
        </div>
      </div>

      <div class="card-actions flex-between mt-3 pt-2 border-top">
        <a [routerLink]="['/students', student().id]" class="btn btn-outline btn-sm">
          View Profile
        </a>
        <div class="status-dropdown-wrapper">
          <select 
            #statusSelect 
            [value]="student().status" 
            (change)="onStatusSelect(statusSelect.value)" 
            class="form-select form-select-sm">
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Graduated">Graduated</option>
            <option value="Probation">Probation</option>
          </select>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .student-card {
      display: flex;
      flex-direction: column;
      height: 100%;
      background: var(--bg-card);
      position: relative;
    }

    .student-id {
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--text-muted);
    }

    .student-profile-section {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .avatar-img {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid var(--primary);
      box-shadow: var(--shadow-sm);
    }

    .student-name {
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--text-main);
      line-height: 1.2;
    }

    .student-email {
      font-size: 0.8rem;
      color: var(--text-muted);
      word-break: break-all;
    }

    .student-dept {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--primary);
      margin-top: 0.15rem;
    }

    .student-bio {
      font-size: 0.85rem;
      color: var(--text-muted);
      margin-bottom: 1.25rem;
      flex: 1;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .card-metrics-grid {
      background-color: var(--primary-light);
      padding: 0.75rem 1rem;
      border-radius: var(--radius-md);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    .metric-item {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
      min-width: 0;
    }

    .text-right {
      text-align: right;
    }

    .metric-label {
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      color: var(--text-muted);
      white-space: nowrap;
    }

    .metric-value {
      font-size: 0.85rem;
      font-weight: 700;
      color: var(--text-main);
      white-space: nowrap;
    }

    .border-top {
      border-top: 1px solid var(--border-color);
    }

    .form-select-sm {
      padding: 0.25rem 0.5rem;
      font-size: 0.78rem;
      border-radius: 6px;
    }
  `]
})
export class StudentCardComponent {
  // Angular 20 Signal Inputs & Outputs
  student = input.required<Student>();
  statusChange = output<{ id: number; status: StudentStatus }>();
  deleteStudent = output<number>();

  onStatusSelect(val: string) {
    this.statusChange.emit({
      id: this.student().id,
      status: val as StudentStatus
    });
  }

  getStatusBadgeClass(status: StudentStatus): string {
    switch (status) {
      case 'Active': return 'badge-success';
      case 'On Leave': return 'badge-warning';
      case 'Graduated': return 'badge-info';
      case 'Probation': return 'badge-danger';
      default: return 'badge-primary';
    }
  }
}
