
import React from 'react';

export const CheckIcon = () => (
  <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
  </svg>
);

export const CrossIcon = () => (
  <svg className="w-5 h-5 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export const CARGO_OPTIONS = [
  "Fundador",
  "Sócio",
  "Comercial",
  "Estagiário",
  "Outro"
];

export const DECISOR_OPTIONS = [
  "Sim",
  "Não"
];

export const ESTAGIO_OPTIONS = [
  "Apenas na ideia",
  "Já tenho o escopo escrito",
  "Já tentei desenvolver com terceiros, mas não avançou",
  "Orçamento aprovado — busco parceiro"
];

export const URGENCIA_OPTIONS = [
  "Para ontem",
  "Próximos 30 dias",
  "Próximos 90 dias",
  "Não tenho pressa"
];

export const FATURAMENTO_OPTIONS = [
  "Até R$ 5.000",
  "De R$5.000 a R$15.000",
  "De R$15.000 a R$20.000",
  "De R$20.000 a R$50.000",
  "De R$50.000 a R$100.000",
  "De R$100.000 a R$250.000",
  "Acima de R$500.000"
];

export const ORCAMENTO_OPTIONS = [
  "Até R$5.000",
  "De R$5.000 a R$15.000",
  "De R$15.000 a R$20.000",
  "De R$20.000 a R$50.000",
  "De R$50.000 a R$100.000",
  "De R$100.000 a R$250.000",
  "Acima de R$500.000"
];
