import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConfiguracionService } from '../../core/services/configuracion.service';
import { ConfiguracionBackoffice } from '../../core/models/configuracion.model';

@Component({ selector: 'app-configuracion', standalone: true, imports: [FormsModule], templateUrl: './configuracion.component.html' })
export class ConfiguracionComponent {
  private readonly api = inject(ConfiguracionService);
  config: ConfiguracionBackoffice | null = null;
  readonly cargando = signal(false); readonly guardando = signal(false);
  readonly error = signal<string | null>(null); readonly mensaje = signal<string | null>(null);
  constructor() { this.cargar(); }
  cargar(): void {
    this.cargando.set(true); this.error.set(null); this.mensaje.set(null);
    this.api.obtener().subscribe({
      next: c => { this.config = c; this.config.banco.password = ''; this.cargando.set(false); },
      error: e => { this.error.set(e?.error?.error ?? 'No se pudo cargar la configuracion.'); this.cargando.set(false); }
    });
  }
  guardar(): void {
    if (!this.config) return;
    this.guardando.set(true); this.error.set(null); this.mensaje.set(null);
    this.api.actualizar(this.config).subscribe({
      next: c => { this.config = c; this.config.banco.password = ''; this.mensaje.set('Configuracion guardada.'); this.guardando.set(false); },
      error: e => { this.error.set(e?.error?.error ?? 'No se pudo guardar.'); this.guardando.set(false); }
    });
  }
}
