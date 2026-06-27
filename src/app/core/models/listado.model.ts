// Tipos comunes de los listados paginados.

export interface PagedResult<T> {
  total: number;
  pagina: number;
  tamPagina: number;
  totalPaginas: number;
  items: T[];
}

export interface ListadoFiltro {
  estado?: number | null;
  texto?: string | null;
  operacion?: string | null;
  httpStatus?: number | null;
  tipo?: string | null;
  desde?: string | null;
  hasta?: string | null;
  pagina?: number;
  tam?: number;
}
