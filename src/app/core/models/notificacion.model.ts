export interface NotificacionListItem {
  id: number;
  retiroId: number;
  tipo: string;
  emailDestino: string;
  nombreDestino?: string;
  estatus: string;
  monto: number;
  estado: number;
  estadoNombre: string;
  intentos: number;
  ultimoError?: string;
  fechaCreacion: string;
  fechaEnvio?: string;
}
