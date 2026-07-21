import { HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest, HttpResponse } from '@angular/common/http';
import { Observable, delay, of } from 'rxjs';

export const mockApiInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> => {
  const { url, method } = req;

  if (url.includes('/api/students') && method === 'GET') {
    return of(new HttpResponse({
      status: 200,
      body: [
        { id: 101, name: 'Sarah Jenkins', department: 'Computer Science', gpa: 3.92 },
        { id: 102, name: 'Marcus Vance', department: 'Data Science', gpa: 3.75 }
      ]
    })).pipe(delay(200));
  }

  if (url.includes('/api/courses') && method === 'GET') {
    return of(new HttpResponse({
      status: 200,
      body: [
        { id: 1, code: 'CS-401', title: 'Advanced Angular 20 Architecture', credits: 4 }
      ]
    })).pipe(delay(200));
  }

  return next(req);
};
