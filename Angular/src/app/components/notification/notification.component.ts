import { Component, inject, OnInit } from '@angular/core';
import { NotificationService } from '../../services/notification.service';

/**
 * Hands-On 6 Task 2: Hierarchical Dependency Injection Demonstration
 *
 * Using `providers: [NotificationService]` in the @Component decorator creates a new,
 * separate NotificationService instance scoped exclusively to this component instance and its children.
 * Unlike `providedIn: 'root'` (singleton), this instance is isolated and destroyed when this component is destroyed.
 */
@Component({
  selector: 'app-notification-widget',
  standalone: true,
  providers: [NotificationService], // Component-level isolated DI provider instance
  template: `
    <div class="notification-widget card p-3 border-orange mb-3">
      <h4>Scoped Notifications (Hierarchical DI)</h4>
      @for (msg of notifications; track msg) {
        <p class="mb-1 text-muted">{{ msg }}</p>
      } @empty {
        <p class="text-muted">No scoped notifications.</p>
      }
    </div>
  `,
  styles: [`
    .border-orange {
      border-left: 4px solid var(--primary);
    }
  `]
})
export class NotificationComponent implements OnInit {
  private notificationService = inject(NotificationService);
  notifications: string[] = [];

  ngOnInit(): void {
    this.notificationService.addNotification('NotificationComponent initialised with isolated service instance.');
    this.notifications = this.notificationService.getNotifications();
  }
}
