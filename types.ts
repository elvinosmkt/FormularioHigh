
export enum AppView {
  FORM = 'FORM',
  RESULT = 'RESULT'
}

export interface FormData {
  nome: string;
  email: string;
  whatsapp: string;
  empresa: string;
  
  // Qualificadores
  cargo: string;
  decisor: string; // Sim ou Não
  estagioProjeto: string;
  obstaculo: string;
  urgencia: string;
  faturamento: string;
  orcamento: string;
  
  // Abertas
  porqueSelecionar: string;
  maioresDesafios: string;
}

export interface ScoreResult {
  passed: boolean;
  score: number;
}
