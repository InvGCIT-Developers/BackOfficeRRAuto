import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { WorkerEstado, WorkerUpdate } from '../models/worker.model';

@Injectable({ providedIn: 'root' })
export class WorkerService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/worker`;

  estado(): Observable<WorkerEstado> {
    return this.http.get<WorkerEstado>(`${this.base}/estado`);
  }

  pausar(): Observable<WorkerEstado> {
    return this.http.post<WorkerEstado>(`${this.base}/pausar`, {});
  }

  reanudar(): Observable<WorkerEstado> {
    return this.http.post<WorkerEstado>(`${this.base}/reanudar`, {});
  }

  horario(horaInicio: string, horaFin: string): Observable<WorkerEstado> {
    return this.http.put<WorkerEstado>(`${this.base}/horario`, { horaInicio, horaFin });
  }

  config(cambios: WorkerUpdate): Observable<WorkerEstado> {
    return this.http.put<WorkerEstado>(`${this.base}/config`, cambios);
  }
}
