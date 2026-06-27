import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ListadoFiltro, PagedResult } from '../models/listado.model';
import { AuditLogListItem } from '../models/auditlog.model';
import { toParams } from './query.util';

@Injectable({ providedIn: 'root' })
export class AuditlogsService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/auditlogs`;

  listar(filtro: ListadoFiltro): Observable<PagedResult<AuditLogListItem>> {
    return this.http.get<PagedResult<AuditLogListItem>>(this.base, { params: toParams(filtro) });
  }

  exportar(filtro: ListadoFiltro): Observable<Blob> {
    return this.http.get(`${this.base}/exportar`, {
      params: toParams(filtro),
      responseType: 'blob'
    });
  }
}
