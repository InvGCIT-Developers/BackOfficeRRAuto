export interface WalletPendiente {
  idTransaccion: number; usuario?: string; agente?: string; correo?: string; cedula?: string; fecha_Sist?: string;
  monto: number; moneda: string; banco?: string; numeroCta?: string; topeMaximo?: number; superaTopeMaximo: boolean;
}
export interface WalletPendientesResultado { exito: boolean; mensaje?: string; retiros: WalletPendiente[]; }
export interface ProcesoRetiroResultado { idTransaccion: number; procesado: boolean; estado?: string; mensaje?: string; publicId?: string; }
export interface WalletProcesoResultado { walletOk: boolean; walletMensaje?: string; procesados: number; resultados: ProcesoRetiroResultado[]; }
