import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="card text-center p-5 fade-in" style="max-width: 600px; margin: 4rem auto;">
      <h1 style="font-size: 4rem; margin-bottom: 0.5rem; color: var(--primary);">404</h1>
      <h2>Page Not Found</h2>
      <p class="text-muted mt-2">The route you navigated to does not exist in Student Course Portal.</p>
      <a routerLink="/dashboard" class="btn btn-primary mt-3">Return to Dashboard</a>
    </div>
  `
})
export class NotFoundComponent {}
