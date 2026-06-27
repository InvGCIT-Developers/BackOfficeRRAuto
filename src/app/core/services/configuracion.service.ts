import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ConfiguracionBackoffice } from '../models/configuracion.model';

@Injectable({ providedIn: 'root' })
export class ConfiguracionService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/configuracion`;
  obtener(): Observable<ConfiguracionBackoffice> { return this.http.get<ConfiguracionBackoffice>(this.url); }
  actualizar(config: ConfiguracionBackoffice): Observable<ConfiguracionBackoffice> {
    return this.http.put<ConfiguracionBackoffice>(this.url, config);
  }
}
