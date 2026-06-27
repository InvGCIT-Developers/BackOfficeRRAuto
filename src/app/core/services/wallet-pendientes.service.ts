import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { WalletPendientesResultado, WalletProcesoResultado } from '../models/wallet-pendiente.model';
@Injectable({ providedIn: 'root' })
export class WalletPendientesService {
  private readonly http = inject(HttpClient); private readonly url = `${environment.apiUrl}/wallet`;
  obtener(): Observable<WalletPendientesResultado> { return this.http.get<WalletPendientesResultado>(`${this.url}/pendientes`); }
  exportar(): Observable<Blob> { return this.http.get(`${this.url}/pendientes/exportar`, { responseType: 'blob' }); }
  procesar(idTransaccion: number, ignorarTopeMaximo: boolean): Observable<WalletProcesoResultado> { return this.http.post<WalletProcesoResultado>(`${this.url}/procesar`, { idTransacciones: [idTransaccion], ignorarTopeMaximo }); }
  procesarTodos(ignorarTopeMaximo: boolean): Observable<WalletProcesoResultado> { return this.http.post<WalletProcesoResultado>(`${this.url}/procesar`, { idTransacciones: [], ignorarTopeMaximo }); }
}
