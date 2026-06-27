import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { AuditlogsService } from '../../core/services/auditlogs.service';
import { ListadoFiltro } from '../../core/models/listado.model';
import { AuditLogListItem } from '../../core/models/auditlog.model';
import { PaginadorComponent } from '../../shared/paginador.component';

@Component({
  selector: 'app-auditlogs',
  standalone: true,
  imports: [FormsModule, DatePipe, PaginadorComponent],
  templateUrl: './auditlogs.component.html'
})
export class AuditlogsComponent {
  private readonly api = inject(AuditlogsService);
  operacion = '';
  texto = '';
  httpStatus: number | null = null;
  readonly items = signal<AuditLogListItem[]>([]);
  readonly total = signal(0);
  readonly pagina = signal(1);
  readonly totalPaginas = signal(1);
  readonly cargando = signal(false);
  readonly exportando = signal(false);
  readonly error = signal<string | null>(null);
  readonly abierto = signal<Set<number>>(new Set());

  constructor() { this.cargar(); }

  private filtro(): ListadoFiltro {
    return { operacion: this.operacion || null, httpStatus: this.httpStatus, texto: this.texto || null, pagina: this.pagina(), tam: 25 };
  }
  cargar(): void {
    this.cargando.set(true); this.error.set(null);
    this.api.listar(this.filtro()).subscribe({
      next: (r) => { this.items.set(r.items); this.total.set(r.total); this.totalPaginas.set(r.totalPaginas); this.cargando.set(false); },
      error: (e) => { this.error.set(e?.error?.error ?? 'Error cargando trazas.'); this.cargando.set(false); }
    });
  }
  toggle(id: number): void {
    const s = new Set(this.abierto());
    s.has(id) ? s.delete(id) : s.add(id);
    this.abierto.set(s);
  }
  primera(): void { this.pagina.set(1); this.cargar(); }
  irPagina(p: number): void { this.pagina.set(p); this.cargar(); }

  exportar(): void {
    this.exportando.set(true);
    this.error.set(null);
    this.api.exportar(this.filtro()).subscribe({
      next: (archivo) => {
        const url = URL.createObjectURL(archivo);
        const enlace = document.createElement('a');
        enlace.href = url;
        enlace.download = `trazas-${new Date().toISOString().replace(/[:.]/g, '-')}.xlsx`;
        enlace.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 0);
        this.exportando.set(false);
      },
      error: () => {
        this.error.set('No se pudo exportar el archivo Excel.');
        this.exportando.set(false);
      }
    });
  }
}
