import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { StudentCardComponent } from '../student-card/student-card.component';
import { StudentStatus } from '../../models/student.model';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [FormsModule, RouterLink, StudentCardComponent],
  template: `
    <div class="student-list-page fade-in">
      <div class="page-header flex-between">
        <div>
          <h1 class="page-title">Student Directory</h1>
          <p class="page-subtitle">Manage, search, and monitor student academic standing</p>
        </div>

        <div class="header-actions">
          <a routerLink="/students/add-td" class="btn btn-outline">
            Quick Add (TD)
          </a>
          <a routerLink="/students/add-reactive" class="btn btn-primary">
            Register Student (Reactive)
          </a>
        </div>
      </div>

      <!-- Quick Metrics Summary -->
      <div class="metrics-banner grid-3 mb-3">
        <div class="card metric-card">
          <div>
            <div class="metric-num">{{ studentService.totalStudents() }}</div>
            <div class="metric-title">Total Enrolled Students</div>
          </div>
        </div>

        <div class="card metric-card">
          <div>
            <div class="metric-num">{{ studentService.honorRollCount() }}</div>
            <div class="metric-title">Honor Roll (GPA ≥ 3.5)</div>
          </div>
        </div>

        <div class="card metric-card">
          <div>
            <div class="metric-num">{{ studentService.averageGpa() }}</div>
            <div class="metric-title">Average Portal GPA</div>
          </div>
        </div>
      </div>

      <!-- Search & Filtering Toolbar -->
      <div class="card filter-card mb-3">
        <div class="filter-grid">
          <div class="form-group search-input-group">
            <label class="form-label">Search Students</label>
            <input 
              type="text" 
              [ngModel]="studentService.searchQuery()" 
              (ngModelChange)="studentService.searchQuery.set($event)" 
              placeholder="Search by name, email, or department..." 
              class="form-control" />
          </div>

          <div class="form-group">
            <label class="form-label">Filter Department</label>
            <select 
              [ngModel]="studentService.selectedDepartment()" 
              (ngModelChange)="studentService.selectedDepartment.set($event)" 
              class="form-select">
              <option value="All">All Departments</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Data Science">Data Science</option>
              <option value="Software Engineering">Software Engineering</option>
              <option value="Cybersecurity">Cybersecurity</option>
              <option value="Artificial Intelligence">Artificial Intelligence</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Filter Academic Status</label>
            <select 
              [ngModel]="studentService.selectedStatus()" 
              (ngModelChange)="studentService.selectedStatus.set($event)" 
              class="form-select">
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
              <option value="Graduated">Graduated</option>
              <option value="Probation">Probation</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Student Card Grid with Modern Control Flow -->
      <div class="grid-3">
        @for (student of studentService.filteredStudents(); track student.id) {
          <app-student-card 
            [student]="student"
            (statusChange)="onStatusChange($event)">
          </app-student-card>
        } @empty {
          <div class="empty-state-card card grid-span-full">
            <div class="empty-icon">🔎</div>
            <h3>No Students Match Criteria</h3>
            <p>Try adjusting your search query or department filters to locate student records.</p>
            <button (click)="resetFilters()" class="btn btn-outline mt-2">Reset Filters</button>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .header-actions {
      display: flex;
      gap: 0.75rem;
    }

    .metric-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1.25rem;
    }

    .metric-icon {
      font-size: 2rem;
      background-color: transparent;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .metric-num {
      font-size: 1.5rem;
      font-weight: 800;
      color: var(--text-main);
      line-height: 1.1;
    }

    .metric-title {
      font-size: 0.8rem;
      color: var(--text-muted);
      font-weight: 600;
    }

    .filter-card {
      padding: 1.25rem;
    }

    .filter-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr;
      gap: 1rem;
    }

    .search-input-group {
      margin-bottom: 0;
    }

    .grid-span-full {
      grid-column: 1 / -1;
    }

    .empty-state-card {
      text-align: center;
      padding: 4rem 2rem;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .empty-icon {
      font-size: 3rem;
      margin-bottom: 0.5rem;
    }

    @media (max-width: 768px) {
      .filter-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class StudentListComponent {
  studentService = inject(StudentService);

  onStatusChange(event: { id: number; status: StudentStatus }) {
    this.studentService.updateStudentStatus(event.id, event.status);
  }

  resetFilters() {
    this.studentService.searchQuery.set('');
    this.studentService.selectedDepartment.set('All');
    this.studentService.selectedStatus.set('All');
  }
}
