import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authToken = 'Bearer sample-jwt-token-angular-20-hands-on';

  const authReq = req.clone({
    setHeaders: {
      Authorization: authToken,
      'X-Client-Platform': 'StudentCoursePortal-Angular20'
    }
  });

  return next(authReq);
};
