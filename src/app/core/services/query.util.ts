import { HttpParams } from '@angular/common/http';
import { ListadoFiltro } from '../models/listado.model';

/** Convierte un filtro en HttpParams, omitiendo nulos/vacíos. */
export function toParams(filtro: ListadoFiltro): HttpParams {
  let p = new HttpParams();
  Object.entries(filtro).forEach(([k, v]) => {
    if (v !== null && v !== undefined && v !== '') p = p.set(k, String(v));
  });
  return p;
}
