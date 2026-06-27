import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, DecimalPipe } from '@angular/common';
import { NotificacionesService } from '../../core/services/notificaciones.service';
import { ListadoFiltro } from '../../core/models/listado.model';
import { NotificacionListItem } from '../../core/models/notificacion.model';
import { PaginadorComponent } from '../../shared/paginador.component';

@Component({
  selector: 'app-notificaciones',
  standalone: true,
  imports: [FormsModule, DatePipe, DecimalPipe, PaginadorComponent],
  templateUrl: './notificaciones.component.html'
})
export class NotificacionesComponent {
  private readonly api = inject(NotificacionesService);
  texto = '';
  tipo = '';
  readonly items = signal<NotificacionListItem[]>([]);
  readonly total = signal(0);
  readonly pagina = signal(1);
  readonly totalPaginas = signal(1);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  constructor() { this.cargar(); }

  private filtro(): ListadoFiltro {
    return { texto: this.texto || null, tipo: this.tipo || null, pagina: this.pagina(), tam: 25 };
  }
  cargar(): void {
    this.cargando.set(true); this.error.set(null);
    this.api.listar(this.filtro()).subscribe({
      next: (r) => { this.items.set(r.items); this.total.set(r.total); this.totalPaginas.set(r.totalPaginas); this.cargando.set(false); },
      error: (e) => { this.error.set(e?.error?.error ?? 'Error cargando correos.'); this.cargando.set(false); }
    });
  }
  primera(): void { this.pagina.set(1); this.cargar(); }
  irPagina(p: number): void { this.pagina.set(p); this.cargar(); }
}
