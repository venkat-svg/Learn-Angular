import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import Snackbar from 'awesome-snackbar';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
   return next(req).pipe(
    catchError(error => {

      new Snackbar(
        error.message || 'API Error',
        {
          position: 'top-center',
          timeout: 3000,
        }
      );

      return throwError(() => error);
    })
  );
};
