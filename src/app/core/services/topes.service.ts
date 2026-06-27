import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { TopeDto } from '../models/tope.model';
@Injectable({ providedIn: 'root' })
export class TopesService {
  private readonly http = inject(HttpClient); private readonly url = `${environment.apiUrl}/topes`;
  obtener(): Observable<TopeDto[]> { return this.http.get<TopeDto[]>(this.url); }
  actualizar(topes: TopeDto[]): Observable<TopeDto[]> { return this.http.put<TopeDto[]>(this.url, { topes }); }
}
