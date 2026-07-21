import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="header-nav card p-3 mb-3">
      <div class="flex-between">
        <span class="font-bold text-lg">Student Course Portal</span>
        <nav class="flex-center gap-3">
          <a routerLink="/home" routerLinkActive="active">Home</a>
          <a routerLink="/courses" routerLinkActive="active">Courses</a>
          <a routerLink="/profile" routerLinkActive="active">Profile</a>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    .header-nav a {
      text-decoration: none;
      color: var(--text-main);
      font-weight: 600;
    }
    .header-nav a.active {
      color: var(--primary);
    }
  `]
})
export class HeaderComponent {}
