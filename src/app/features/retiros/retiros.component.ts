import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RetirosService } from '../../core/services/retiros.service';
import { ListadoFiltro } from '../../core/models/listado.model';
import { ESTADO_RETIRO, RetiroListItem } from '../../core/models/retiro.model';
import { EstadoBadgeComponent } from '../../shared/estado-badge.component';
import { PaginadorComponent } from '../../shared/paginador.component';

@Component({
  selector: 'app-retiros',
  standalone: true,
  imports: [FormsModule, DatePipe, DecimalPipe, EstadoBadgeComponent, PaginadorComponent],
  templateUrl: './retiros.component.html'
})
export class RetirosComponent {
  private readonly api = inject(RetirosService);

  readonly estados = Object.entries(ESTADO_RETIRO).map(([id, nombre]) => ({ id: Number(id), nombre }));

  estado: number | null = null;
  texto = '';
  desde = '';
  hasta = '';

  readonly items = signal<RetiroListItem[]>([]);
  readonly total = signal(0);
  readonly pagina = signal(1);
  readonly totalPaginas = signal(1);
  readonly cargando = signal(false);
  readonly exportando = signal(false);
  readonly error = signal<string | null>(null);
  readonly aviso = signal<string | null>(null);
  readonly reintentando = signal<string | null>(null);
  readonly reconciliando = signal<string | null>(null);

  readonly tam = 25;

  constructor() { this.cargar(); }

  private filtro(): ListadoFiltro {
    return {
      estado: this.estado, texto: this.texto || null,
      desde: this.desde || null, hasta: this.hasta || null,
      pagina: this.pagina(), tam: this.tam
    };
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.api.listar(this.filtro()).subscribe({
      next: (r) => {
        this.items.set(r.items);
        this.total.set(r.total);
        this.totalPaginas.set(r.totalPaginas);
        this.cargando.set(false);
      },
      error: (e) => { this.error.set(e?.error?.error ?? 'Error cargando retiros.'); this.cargando.set(false); }
    });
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
        enlace.download = `retiros-${new Date().toISOString().replace(/[:.]/g, '-')}.xlsx`;
        enlace.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 0);
        this.exportando.set(false);
      },
      error: () => { this.error.set('No se pudo exportar el archivo Excel.'); this.exportando.set(false); }
    });
  }

  reintentar(r: RetiroListItem): void {
    this.reintentando.set(r.publicId);
    this.api.reintentar(r.publicId).subscribe({
      next: () => { this.reintentando.set(null); this.cargar(); },
      error: (e) => { this.error.set(e?.error?.error ?? 'No se pudo reintentar.'); this.reintentando.set(null); }
    });
  }

  reconciliar(r: RetiroListItem): void {
    const confirmar = window.confirm(
      'Se consultara la operacion existente en el banco. El retiro NO se enviara nuevamente. ¿Continuar?'
    );
    if (!confirmar) return;

    this.reconciliando.set(r.publicId);
    this.error.set(null);
    this.aviso.set(null);
    this.api.reconciliar(r.publicId).subscribe({
      next: (resultado) => {
        this.aviso.set(
          `Reconsulta completada: ${resultado.estadoTexto}. ${resultado.motivoRechazo ?? resultado.mensaje ?? ''}`.trim()
        );
        this.reconciliando.set(null);
        this.cargar();
      },
      error: (e) => {
        this.error.set(e?.error?.error ?? 'No se pudo reconsultar la operacion bancaria.');
        this.reconciliando.set(null);
      }
    });
  }
}
