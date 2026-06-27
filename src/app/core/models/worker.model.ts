export interface WorkerEstado {
  pausado: boolean;
  autoProcesar: boolean;
  horaInicio?: string;
  horaFin?: string;
  intervaloSegundos?: number;
  lotePorCiclo?: number;
  maxParalelo?: number;
  procesandoAhora: boolean;
}

export interface WorkerUpdate {
  pausado?: boolean;
  horaInicio?: string;
  horaFin?: string;
  intervaloSegundos?: number;
  lotePorCiclo?: number;
  maxParalelo?: number;
}
