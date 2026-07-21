# Student Course Portal — Angular

> Owner: Shubham Kumar
> Module: Angular | Cognizant Deepskilling

A full-featured Student Course Portal SPA built with Angular 20, demonstrating components, directives, guards, interceptors, pipes, services, validators, and lazy-loaded routing.

---

## Features

| Area | Details |
|------|---------|
| Students | List, detail, add (template-driven & reactive forms), profile |
| Courses | List, detail, enrollment |
| Dashboard | Overview with analytics |
| Auth | Route guards (`authGuard`, `unsavedChangesGuard`) |
| Notifications | Toast notification system |

---

## Project Structure

```
src/app/
├── components/         # All UI components
│   ├── dashboard/
│   ├── student-list/
│   ├── student-detail/
│   ├── student-profile/
│   ├── student-add-td/         # Template-driven form
│   ├── student-form-reactive/  # Reactive form
│   ├── course-list/
│   ├── course-card/
│   ├── course-enrollment/
│   ├── analytics/
│   ├── notification/
│   ├── toast-container/
│   ├── navbar/
│   ├── header/
│   ├── footer/
│   ├── home/
│   └── not-found/
├── directives/         # highlight, gpa-highlight, hover-card
├── guards/             # authGuard, unsavedChangesGuard
├── interceptors/       # auth, error, mock-api
├── models/             # Student, Course, EnrollmentRecord interfaces
├── pipes/              # gpa-grade, credit-label, course-duration, department-filter
├── services/           # StudentService, CourseService, EnrollmentService, NotificationService, ApiService
├── validators/         # custom-validators
└── app.routes.ts       # Lazy-loaded route config
```

---

## Routes

| Path | Component | Guard |
|------|-----------|-------|
| `/dashboard` | DashboardComponent | — |
| `/students` | StudentListComponent | — |
| `/students/add-td` | StudentAddTdComponent | — |
| `/students/add-reactive` | StudentFormReactiveComponent | `unsavedChangesGuard` |
| `/students/:id` | StudentDetailComponent | `authGuard` |
| `/profile` | StudentProfileComponent | `authGuard` |
| `/courses` | CourseListComponent | — |
| `/enrollment` | CourseEnrollmentComponent | — |
| `/analytics` | AnalyticsComponent | — |
| `/**` | NotFoundComponent | — |

---

## Models

**Student** — `id`, `name`, `email`, `department`, `gpa`, `enrollmentDate`, `status`, `enrolledCourseIds`

**Course** — `id`, `code`, `title`, `department`, `credits`, `instructor`, `capacity`, `enrolledCount`, `level`

---

## How to Run

```bash
cd Angular
npm install
ng serve
```

App runs at `http://localhost:4200`

To run the mock JSON API alongside:

```bash
npx json-server db.json --port 3000
```

---

## Tech Stack

| Technology | Version |
|------------|---------|
| Angular | 20 |
| TypeScript | ~5.9 |
| RxJS | ~7.8 |
| JSON Server | — |
| Karma + Jasmine | Unit testing |
