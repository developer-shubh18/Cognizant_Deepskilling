import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  notifications = signal<ToastMessage[]>([]);
  private scopedMessages: string[] = [];

  show(type: ToastMessage['type'], title: string, message: string, duration = 4000): void {
    const id = Math.random().toString(36).substring(2, 9);
    const toast: ToastMessage = { id, type, title, message, duration };
    
    this.notifications.update(list => [...list, toast]);

    if (duration > 0) {
      setTimeout(() => {
        this.removeToast(id);
      }, duration);
    }
  }

  showSuccess(title: string, message: string): void {
    this.show('success', title, message);
  }

  showError(title: string, message: string): void {
    this.show('error', title, message, 6000);
  }

  showWarning(title: string, message: string): void {
    this.show('warning', title, message);
  }

  showInfo(title: string, message: string): void {
    this.show('info', title, message);
  }

  removeToast(id: string): void {
    this.notifications.update(list => list.filter(t => t.id !== id));
  }

  // Scoped notifications for Hands-On 6 Task 2
  addNotification(message: string): void {
    this.scopedMessages.push(message);
  }

  getNotifications(): string[] {
    return [...this.scopedMessages];
  }
}
