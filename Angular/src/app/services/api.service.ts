import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of, tap } from 'rxjs';
import { Course } from '../models/course.model';
import { Student } from '../models/student.model';
import { NotificationService } from './notification.service';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private notificationService = inject(NotificationService);

  fetchStudentsFromApi(): Observable<Student[]> {
    return this.http.get<Student[]>('/api/students').pipe(
      tap(() => this.notificationService.showInfo('Mock REST API', 'Fetched students via HttpClient.')),
      catchError(() => of([]))
    );
  }

  fetchCoursesFromApi(): Observable<Course[]> {
    return this.http.get<Course[]>('/api/courses').pipe(
      tap(() => this.notificationService.showInfo('Mock REST API', 'Fetched course catalog via HttpClient.')),
      catchError(() => of([]))
    );
  }
}
