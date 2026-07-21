import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="navbar-header">
      <div class="navbar-container">
        <a routerLink="/dashboard" class="navbar-brand">
          <span class="brand-name">Student Portal</span>
        </a>

        <nav class="navbar-nav">
          <a routerLink="/dashboard" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" class="nav-link">
            Dashboard
          </a>
          <a routerLink="/students" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" class="nav-link">
            Students
            <span class="nav-badge">{{ studentService.totalStudents() }}</span>
          </a>
          <a routerLink="/students/add-td" routerLinkActive="active" class="nav-link">
            Add (Template)
          </a>
          <a routerLink="/students/add-reactive" routerLinkActive="active" class="nav-link">
            Add (Reactive)
          </a>
          <a routerLink="/courses" routerLinkActive="active" class="nav-link">
            Courses
          </a>
          <a routerLink="/enrollment" routerLinkActive="active" class="nav-link">
            Enroll
          </a>
          <a routerLink="/analytics" routerLinkActive="active" class="nav-link">
            Analytics
          </a>
        </nav>

        <div class="navbar-actions">
          <div class="user-pill">
            <div class="avatar">SA</div>
            <span class="user-role">Admin Portal</span>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .navbar-header {
      background-color: #212529;
      color: #ffffff;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .navbar-container {
      max-width: 1320px;
      margin: 0 auto;
      padding: 0.75rem 1.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
    }

    .navbar-brand {
      display: flex;
      align-items: center;
      text-decoration: none;
      white-space: nowrap;
      margin-right: 3rem;
      flex-shrink: 0;
    }

    .brand-name {
      font-size: 1.25rem;
      font-weight: 800;
      color: #ffffff;
      letter-spacing: -0.02em;
      white-space: nowrap;
    }

    .navbar-nav {
      display: flex;
      align-items: center;
      gap: 0.35rem;
      overflow-x: auto;
      scrollbar-width: none; /* Firefox */
      -ms-overflow-style: none; /* IE and Edge */
    }

    .navbar-nav::-webkit-scrollbar {
      display: none; /* Chrome, Safari, Opera */
    }

    .nav-link {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.6rem 0.85rem;
      color: #94a3b8;
      font-size: 0.875rem;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s ease;
      white-space: nowrap;
      border-bottom: 3px solid transparent;
      border-radius: 0;
    }

    .nav-link:hover {
      color: #ffffff;
      background-color: rgba(255, 255, 255, 0.04);
    }

    .nav-link.active {
      color: #f97316;
      font-weight: 700;
      background: transparent;
      box-shadow: none;
      border-bottom: 3px solid #f97316;
    }

    .nav-badge {
      background-color: #fb923c;
      color: #0f172a;
      font-size: 0.7rem;
      font-weight: 800;
      padding: 0.1rem 0.45rem;
      border-radius: 999px;
    }

    .navbar-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-left: 2.5rem;
      flex-shrink: 0;
    }

    .user-pill {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      background: rgba(255, 255, 255, 0.08);
      padding: 0.35rem 0.9rem 0.35rem 0.35rem;
      border-radius: 6px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      white-space: nowrap;
    }

    .avatar {
      width: 32px;
      height: 32px;
      flex-shrink: 0;
      background: #f97316;
      color: #ffffff;
      font-weight: 700;
      font-size: 0.75rem;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .user-role {
      font-size: 0.8rem;
      color: #cbd5e1;
      font-weight: 600;
      white-space: nowrap;
    }

    @media (max-width: 992px) {
      .navbar-container {
        flex-direction: column;
        align-items: stretch;
      }
      .navbar-actions {
        justify-content: flex-end;
      }
    }
  `]
})
export class NavbarComponent {
  studentService = inject(StudentService);
}
