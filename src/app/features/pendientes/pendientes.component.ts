import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { WalletPendiente } from '../../core/models/wallet-pendiente.model';
import { WalletPendientesService } from '../../core/services/wallet-pendientes.service';
import { PaginadorComponent } from '../../shared/paginador.component';

@Component({
  selector: 'app-pendientes',
  standalone: true,
  imports: [DatePipe, DecimalPipe, FormsModule, PaginadorComponent],
  templateUrl: './pendientes.component.html'
})
export class PendientesComponent {
  private readonly api = inject(WalletPendientesService);

  readonly items = signal<WalletPendiente[]>([]);
  readonly filtro = signal('');
  readonly pagina = signal(1);
  readonly tamPagina = 15;
  readonly cargando = signal(false);
  readonly procesando = signal<number | null>(null);
  readonly procesandoTodos = signal(false);
  readonly exportando = signal(false);
  readonly error = signal<string | null>(null);
  readonly mensaje = signal<string | null>(null);

  readonly filtrados = computed(() => {
    const texto = this.filtro().trim().toLocaleLowerCase();
    if (!texto) return this.items();

    return this.items().filter((r) => [
      r.idTransaccion,
      r.usuario,
      r.agente,
      r.cedula,
      r.numeroCta,
      r.banco,
      r.monto
    ].some((valor) => String(valor ?? '').toLocaleLowerCase().includes(texto)));
  });

  readonly total = computed(() => this.filtrados().length);
  readonly totalPaginas = computed(() => Math.max(1, Math.ceil(this.total() / this.tamPagina)));
  readonly itemsPagina = computed(() => {
    const inicio = (this.pagina() - 1) * this.tamPagina;
    return this.filtrados().slice(inicio, inicio + this.tamPagina);
  });

  constructor() { this.cargar(); }

  cargar(): void {
    this.cargando.set(true);
    this.error.set(null);
    this.api.obtener().subscribe({
      next: (r) => {
        this.items.set(r.retiros ?? []);
        if (this.pagina() > this.totalPaginas()) this.pagina.set(this.totalPaginas());
        this.cargando.set(false);
      },
      error: (e) => {
        this.error.set(e?.error?.error ?? 'No se pudieron consultar los pendientes.');
        this.cargando.set(false);
      }
    });
  }

  aplicarFiltro(valor: string): void {
    this.filtro.set(valor);
    this.pagina.set(1);
  }

  irPagina(pagina: number): void {
    this.pagina.set(pagina);
  }

  exportar(): void {
    this.exportando.set(true);
    this.error.set(null);
    this.api.exportar().subscribe({
      next: (archivo) => {
        const url = URL.createObjectURL(archivo);
        const enlace = document.createElement('a');
        enlace.href = url;
        enlace.download = `pendientes-${new Date().toISOString().replace(/[:.]/g, '-')}.xlsx`;
        enlace.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 0);
        this.exportando.set(false);
      },
      error: () => { this.error.set('No se pudo exportar el archivo Excel.'); this.exportando.set(false); }
    });
  }

  procesar(item: WalletPendiente): void {
    let ignorar = false;
    if (item.superaTopeMaximo) {
      if (!window.confirm(`El monto ${item.monto} ${item.moneda} supera el tope ${item.topeMaximo}. ¿Desea ignorar el tope y procesarlo?`)) return;
      ignorar = true;
    }

    this.procesando.set(item.idTransaccion);
    this.error.set(null);
    this.mensaje.set(null);
    this.api.procesar(item.idTransaccion, ignorar).subscribe({
      next: (r) => {
        const resultado = r.resultados?.[0];
        this.mensaje.set(resultado?.procesado
          ? `Retiro ${item.idTransaccion} procesado: ${resultado.estado}.`
          : (resultado?.mensaje ?? 'No se procesó.'));
        this.procesando.set(null);
        this.cargar();
      },
      error: (e) => {
        this.error.set(e?.error?.error ?? 'No se pudo procesar el retiro.');
        this.procesando.set(null);
      }
    });
  }

  procesarTodos(): void {
    const pendientes = this.items();
    if (pendientes.length === 0) return;

    const sobreTope = pendientes.filter((item) => item.superaTopeMaximo);
    const detalleTope = sobreTope.length > 0
      ? `\n\n${sobreTope.length} retiro(s) superan el tope. Al continuar se autorizará ignorar el tope para esos retiros.`
      : '';
    if (!window.confirm(`Se procesarán los ${pendientes.length} retiros pendientes del wallet.${detalleTope}\n\n¿Desea continuar?`)) return;

    const ignorarTope = sobreTope.length > 0;
    this.procesandoTodos.set(true);
    this.error.set(null);
    this.mensaje.set(null);
    this.api.procesarTodos(ignorarTope).subscribe({
      next: (resultado) => {
        const total = resultado.resultados?.length ?? 0;
        const fallidos = resultado.resultados?.filter((item) => !item.procesado).length ?? 0;
        this.mensaje.set(`Procesamiento finalizado: ${resultado.procesados} de ${total} procesados${fallidos > 0 ? `; ${fallidos} con error` : ''}.`);
        this.procesandoTodos.set(false);
        this.cargar();
      },
      error: (e) => {
        this.error.set(e?.error?.error ?? 'No se pudieron procesar todos los pendientes.');
        this.procesandoTodos.set(false);
      }
    });
  }
}
