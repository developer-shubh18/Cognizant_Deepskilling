import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="portal-footer">
      <div class="footer-container">
        <div class="footer-brand">
          <h4>🎓 Student Course Portal</h4>
          <p>Angular 20 Enterprise Hands-On 1 to 10 Reference Architecture</p>
        </div>
        <div class="footer-links">
          <span class="tech-pill">Angular Signals</span>
          <span class="tech-pill">Standalone Architecture</span>
          <span class="tech-pill">Reactive & Template Forms</span>
          <span class="tech-pill">RxJS & HttpClient</span>
        </div>
        <div class="footer-copyright">
          &copy; 2026 Student Course Management System. All Rights Reserved.
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .portal-footer {
      background-color: var(--bg-card);
      border-top: 1px solid var(--border-color);
      padding: 2rem 1.5rem;
      margin-top: 3rem;
      color: var(--text-muted);
      font-size: 0.875rem;
    }

    .footer-container {
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
      text-align: center;
    }

    .footer-brand h4 {
      color: var(--text-main);
      font-size: 1.1rem;
      font-weight: 700;
      margin-bottom: 0.25rem;
    }

    .footer-links {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      justify-content: center;
    }

    .tech-pill {
      background-color: var(--primary-light);
      color: var(--primary);
      padding: 0.25rem 0.75rem;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .footer-copyright {
      font-size: 0.8rem;
      opacity: 0.8;
    }
  `]
})
export class FooterComponent {}
