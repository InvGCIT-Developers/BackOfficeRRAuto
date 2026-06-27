import { Component, Input } from '@angular/core';

/** Chip de color según el estado del retiro (0..7). */
@Component({
  selector: 'app-estado-badge',
  standalone: true,
  templateUrl: './estado-badge.component.html'
})
export class EstadoBadgeComponent {
  @Input() estado = 0;
  @Input() nombre = '';

  get texto(): string {
    return this.nombre || String(this.estado);
  }

  get clase(): string {
    switch (this.estado) {
      case 4: return 'bg-green-100 text-green-800';       // Aprobado
      case 3: return 'bg-amber-100 text-amber-800';       // EnEspera
      case 5: return 'bg-red-100 text-red-800';           // Rechazado
      case 7: return 'bg-orange-100 text-orange-800';     // ErrorEnvio
      case 6: return 'bg-violet-100 text-violet-800';     // Indeterminado
      case 2: return 'bg-sky-100 text-sky-800';           // Enviando
      default: return 'bg-neutral-100 text-neutral-700';
    }
  }
}
