import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RecargasService } from '../../core/services/recargas.service';
import { ListadoFiltro } from '../../core/models/listado.model';
import { RecargaListItem } from '../../core/models/recarga.model';
import { PaginadorComponent } from '../../shared/paginador.component';

@Component({
  selector: 'app-recargas',
  standalone: true,
  imports: [FormsModule, DatePipe, DecimalPipe, PaginadorComponent],
  templateUrl: './recargas.component.html'
})
export class RecargasComponent {
  private readonly api = inject(RecargasService);
  texto = '';
  estado: number | null = null;
  readonly items = signal<RecargaListItem[]>([]);
  readonly total = signal(0);
  readonly pagina = signal(1);
  readonly totalPaginas = signal(1);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  constructor() { this.cargar(); }

  private filtro(): ListadoFiltro {
    return { texto: this.texto || null, estado: this.estado, pagina: this.pagina(), tam: 25 };
  }
  cargar(): void {
    this.cargando.set(true); this.error.set(null);
    this.api.listar(this.filtro()).subscribe({
      next: (r) => { this.items.set(r.items); this.total.set(r.total); this.totalPaginas.set(r.totalPaginas); this.cargando.set(false); },
      error: (e) => { this.error.set(e?.error?.error ?? 'Error cargando recargas.'); this.cargando.set(false); }
    });
  }
  primera(): void { this.pagina.set(1); this.cargar(); }
  irPagina(p: number): void { this.pagina.set(p); this.cargar(); }
}
