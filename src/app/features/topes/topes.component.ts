import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TopesService } from '../../core/services/topes.service';
import { TopeDto } from '../../core/models/tope.model';
@Component({ selector: 'app-topes', standalone: true, imports: [FormsModule], templateUrl: './topes.component.html' })
export class TopesComponent {
  private readonly api = inject(TopesService); topes: TopeDto[] = [];
  readonly cargando = signal(false); readonly guardando = signal(false); readonly error = signal<string | null>(null); readonly mensaje = signal<string | null>(null);
  constructor() { this.cargar(); }
  cargar(): void { this.cargando.set(true); this.error.set(null); this.api.obtener().subscribe({ next: x => { this.topes = x; this.cargando.set(false); }, error: e => { this.error.set(e?.error?.error ?? 'No se pudieron cargar los topes.'); this.cargando.set(false); } }); }
  guardar(): void { this.guardando.set(true); this.error.set(null); this.mensaje.set(null); this.api.actualizar(this.topes).subscribe({ next: x => { this.topes = x; this.mensaje.set('Topes actualizados.'); this.guardando.set(false); }, error: e => { this.error.set(e?.error?.error ?? 'No se pudieron guardar los topes.'); this.guardando.set(false); } }); }
}
