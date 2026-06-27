export interface RecargaListItem {
  publicId: string;
  referenciaExterna: string;
  destino: string;
  monto: number;
  concepto?: string;
  estado: number;
  estadoNombre: string;
  codigoRespuesta?: string;
  mensajeRespuesta?: string;
  fechaSolicitud: string;
  fechaProceso?: string;
}
