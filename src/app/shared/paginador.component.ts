import { Component, EventEmitter, Input, Output } from '@angular/core';

/** Paginador simple reutilizable. */
@Component({
  selector: 'app-paginador',
  standalone: true,
  templateUrl: './paginador.component.html'
})
export class PaginadorComponent {
  @Input() pagina = 1;
  @Input() totalPaginas = 1;
  @Input() total = 0;
  @Output() cambia = new EventEmitter<number>();

  ir(p: number): void {
    if (p >= 1 && p <= this.totalPaginas) this.cambia.emit(p);
  }
}
