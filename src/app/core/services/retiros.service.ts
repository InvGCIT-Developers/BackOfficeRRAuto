import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ListadoFiltro, PagedResult } from '../models/listado.model';
import { RetiroListItem, RetiroResultado } from '../models/retiro.model';
import { toParams } from './query.util';

@Injectable({ providedIn: 'root' })
export class RetirosService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/retiros`;

  listar(filtro: ListadoFiltro): Observable<PagedResult<RetiroListItem>> {
    return this.http.get<PagedResult<RetiroListItem>>(this.base, { params: toParams(filtro) });
  }

  exportar(filtro: ListadoFiltro): Observable<Blob> {
    return this.http.get(`${this.base}/exportar`, { params: toParams(filtro), responseType: 'blob' });
  }

  reintentar(publicId: string): Observable<unknown> {
    return this.http.post(`${this.base}/${publicId}/reintentar`, {});
  }

  reconciliar(publicId: string): Observable<RetiroResultado> {
    return this.http.post<RetiroResultado>(`${this.base}/${publicId}/reconciliar`, {});
  }
}
