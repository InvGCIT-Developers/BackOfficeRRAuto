import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { WorkerService } from '../../core/services/worker.service';
import { WorkerEstado } from '../../core/models/worker.model';

@Component({
  selector: 'app-worker',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './worker.component.html'
})
export class WorkerComponent {
  private readonly api = inject(WorkerService);

  readonly estado = signal<WorkerEstado | null>(null);
  readonly cargando = signal(false);
  readonly guardando = signal(false);
  readonly error = signal<string | null>(null);

  horaInicio = '';
  horaFin = '';
  intervalo: number | null = null;
  lote: number | null = null;
  paralelo: number | null = null;

  constructor() { this.cargar(); }

  private aplicar(e: WorkerEstado): void {
    this.estado.set(e);
    this.horaInicio = e.horaInicio ?? '';
    this.horaFin = e.horaFin ?? '';
    this.intervalo = e.intervaloSegundos ?? null;
    this.lote = e.lotePorCiclo ?? null;
    this.paralelo = e.maxParalelo ?? null;
  }

  cargar(): void {
    this.cargando.set(true); this.error.set(null);
    this.api.estado().subscribe({
      next: (e) => { this.aplicar(e); this.cargando.set(false); },
      error: (err) => { this.error.set(err?.error?.error ?? 'Error cargando el estado.'); this.cargando.set(false); }
    });
  }

  private hacer(obs: Observable<WorkerEstado>): void {
    this.guardando.set(true); this.error.set(null);
    obs.subscribe({
      next: (e) => { this.aplicar(e); this.guardando.set(false); },
      error: (err) => { this.error.set(err?.error?.error ?? 'No se pudo guardar.'); this.guardando.set(false); }
    });
  }

  pausar(): void {
    if (window.confirm('Se pausarán los workers automáticos de esta empresa. ¿Desea continuar?'))
      this.hacer(this.api.pausar());
  }
  reanudar(): void {
    if (window.confirm('Se reanudarán los workers automáticos de esta empresa. ¿Desea continuar?'))
      this.hacer(this.api.reanudar());
  }
  guardarHorario(): void { this.hacer(this.api.horario(this.horaInicio, this.horaFin)); }
  guardarConfig(): void {
    this.hacer(this.api.config({
      intervaloSegundos: this.intervalo ?? -1,
      lotePorCiclo: this.lote ?? -1,
      maxParalelo: this.paralelo ?? -1
    }));
  }
}
