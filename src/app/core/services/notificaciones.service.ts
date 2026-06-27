import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ListadoFiltro, PagedResult } from '../models/listado.model';
import { NotificacionListItem } from '../models/notificacion.model';
import { toParams } from './query.util';

@Injectable({ providedIn: 'root' })
export class NotificacionesService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/notificaciones`;

  listar(filtro: ListadoFiltro): Observable<PagedResult<NotificacionListItem>> {
    return this.http.get<PagedResult<NotificacionListItem>>(this.base, { params: toParams(filtro) });
  }
}
