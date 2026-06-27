export interface AuditLogListItem {
  id: number;
  siteId?: number;
  traceId: string;
  direccion: string;
  operacion: string;
  metodo: string;
  url: string;
  requestBody?: string;
  responseBody?: string;
  httpStatus?: number;
  duracionMs: number;
  error?: string;
  fecha: string;
}
