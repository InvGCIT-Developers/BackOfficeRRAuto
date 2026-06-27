import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth.service';

/** Agrega el Bearer a cada request y, si el backend responde 401, cierra la sesión. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.token();

  const autorizado = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(autorizado).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401 && token) auth.cerrarLocal();
      return throwError(() => err);
    })
  );
};
