export interface RetiroListItem {
  publicId: string;
  referenciaExterna: string;
  cedula: string;
  cuenta?: string;
  telefono?: string;
  monto: number;
  moneda: string;
  usuario: string;
  agente: string;
  estado: number;
  estadoNombre: string;
  codigoRespuesta?: string;
  mensajeRespuesta?: string;
  motivoRechazo?: string;
  idOperacionBanco?: string;
  referencia?: string;
  puedeReintentar: boolean;
  puedeReconciliar: boolean;
  email?: string;
  fechaSolicitud: string;
  fechaEnvio?: string;
  fechaFinal?: string;
}

export interface RetiroResultado {
  publicId: string;
  estado: number;
  estadoTexto: string;
  codigo?: string;
  mensaje?: string;
  motivoRechazo?: string;
}

// Estados del retiro (enum del backend).
export const ESTADO_RETIRO: Record<number, string> = {
  0: 'Solicitado', 1: 'Validando', 2: 'Enviando', 3: 'EnEspera',
  4: 'Aprobado', 5: 'Rechazado', 6: 'Indeterminado', 7: 'ErrorEnvio'
};
