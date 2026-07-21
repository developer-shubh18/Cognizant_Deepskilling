import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { unsavedChangesGuard } from './guards/unsaved-changes.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'home',
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'students',
    loadComponent: () => import('./components/student-list/student-list.component').then(m => m.StudentListComponent)
  },
  {
    path: 'students/add-td',
    loadComponent: () => import('./components/student-add-td/student-add-td.component').then(m => m.StudentAddTdComponent)
  },
  {
    path: 'students/add-reactive',
    loadComponent: () => import('./components/student-form-reactive/student-form-reactive.component').then(m => m.StudentFormReactiveComponent),
    canDeactivate: [unsavedChangesGuard]
  },
  {
    path: 'students/:id',
    loadComponent: () => import('./components/student-detail/student-detail.component').then(m => m.StudentDetailComponent),
    canActivate: [authGuard]
  },
  {
    path: 'profile',
    loadComponent: () => import('./components/student-profile/student-profile.component').then(m => m.StudentProfileComponent),
    canActivate: [authGuard]
  },
  {
    path: 'courses',
    loadComponent: () => import('./components/course-list/course-list.component').then(m => m.CourseListComponent)
  },
  {
    path: 'courses/:id',
    loadComponent: () => import('./components/course-list/course-list.component').then(m => m.CourseListComponent)
  },
  {
    path: 'enrollment',
    loadComponent: () => import('./components/course-enrollment/course-enrollment.component').then(m => m.CourseEnrollmentComponent)
  },
  {
    path: 'enroll',
    loadComponent: () => import('./components/student-add-td/student-add-td.component').then(m => m.StudentAddTdComponent)
  },
  {
    path: 'enroll-reactive',
    loadComponent: () => import('./components/student-form-reactive/student-form-reactive.component').then(m => m.StudentFormReactiveComponent),
    canDeactivate: [unsavedChangesGuard]
  },
  {
    path: 'analytics',
    loadComponent: () => import('./components/analytics/analytics.component').then(m => m.AnalyticsComponent)
  },
  {
    path: '**',
    loadComponent: () => import('./components/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];
