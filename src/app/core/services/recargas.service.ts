import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ListadoFiltro, PagedResult } from '../models/listado.model';
import { RecargaListItem } from '../models/recarga.model';
import { toParams } from './query.util';

@Injectable({ providedIn: 'root' })
export class RecargasService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/recargas`;

  listar(filtro: ListadoFiltro): Observable<PagedResult<RecargaListItem>> {
    return this.http.get<PagedResult<RecargaListItem>>(this.base, { params: toParams(filtro) });
  }
}
