
import React, { useState, useEffect } from 'react';
import { FormData, ScoreResult } from '../types';
import { 
  FATURAMENTO_OPTIONS, 
  ORCAMENTO_OPTIONS, 
  URGENCIA_OPTIONS, 
  CARGO_OPTIONS,
  DECISOR_OPTIONS,
  ESTAGIO_OPTIONS
} from '../constants';

interface QualificationFormProps {
  onComplete: (result: ScoreResult) => void;
  onCancel: () => void;
}

const QualificationForm: React.FC<QualificationFormProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<FormData>({
    nome: '', 
    email: '', 
    whatsapp: '', 
    empresa: '', 
    cargo: '',
    decisor: '',
    estagioProjeto: '',
    obstaculo: '',
    urgencia: '',
    faturamento: '',
    orcamento: '',
    porqueSelecionar: '',
    maioresDesafios: ''
  });

  const updateData = (field: keyof FormData, value: any) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const next = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(s => s + 1);
    } else {
      handleFinalSubmit();
    }
  };

  const prev = () => {
    if (currentStep > 0) setCurrentStep(s => s - 1);
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey && isCurrentStepValid()) {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentStep, data]);

  const calculateScore = (): ScoreResult => {
    let disqualified = false;

    // Regra 1: Estagiário é desqualificado
    if (data.cargo === 'Estagiário') disqualified = true;

    // Regra 2: Se não for decisor ("Não"), é desqualificado
    if (data.decisor === 'Não') disqualified = true;

    // Regra 3: "Não tenho pressa" é desqualificado
    if (data.urgencia === 'Não tenho pressa') disqualified = true;

    // Regra 4: Faturamento "Até R$ 5.000" é desqualificado
    if (data.faturamento === 'Até R$ 5.000') disqualified = true;

    // Regra 5: Orçamento "Até R$5.000" é desqualificado
    if (data.orcamento === 'Até R$5.000') disqualified = true;

    // REGRA DE OURO (Override): Se orçamento > 20k, qualifica independente do resto
    const highBudgetOptions = [
      "De R$20.000 a R$50.000",
      "De R$50.000 a R$100.000",
      "De R$100.000 a R$250.000",
      "Acima de R$500.000"
    ];

    if (highBudgetOptions.includes(data.orcamento)) {
      disqualified = false; // Revoga qualquer desqualificação anterior
    }

    return { passed: !disqualified, score: disqualified ? 0 : 100 };
  };

  const handleFinalSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      onComplete(calculateScore());
      setLoading(false);
    }, 1500);
  };

  const steps = [
    { id: 'nome', label: 'Informe seu nome completo', type: 'text' },
    { id: 'email', label: 'Qual é o seu e-mail?', type: 'email' },
    { id: 'whatsapp', label: 'Qual seu whats?', type: 'tel', placeholder: '(00) 00000-0000' },
    { id: 'empresa', label: 'Qual o nome da sua empresa ou projeto?', type: 'text' },
    { id: 'cargo', label: 'Qual o seu cargo atual?', type: 'radio', options: CARGO_OPTIONS },
    { id: 'decisor', label: 'Você é o tomador de decisão final para este projeto ou depende de aprovação?', type: 'radio', options: DECISOR_OPTIONS },
    { id: 'estagioProjeto', label: 'Em qual estágio sua ideia de aplicativo/produto está no momento?', type: 'radio', options: ESTAGIO_OPTIONS },
    { id: 'obstaculo', label: 'Qual o principal obstáculo hoje para tirar este projeto do papel?', type: 'text' },
    { id: 'urgencia', label: 'Qual a urgência para lançar este projeto?', type: 'radio', options: URGENCIA_OPTIONS },
    { id: 'faturamento', label: 'Qual seu faturamento total considerando investimentos, sociedade e outros negócios?', type: 'radio', options: FATURAMENTO_OPTIONS },
    { id: 'orcamento', label: 'Sabemos que o desenvolvimento de um aplicativo robusto exige investimento. Qual é o orçamento aproximado reservado para a execução deste projeto?', type: 'radio', options: ORCAMENTO_OPTIONS },
    { id: 'porqueSelecionar', label: 'Nossa agenda é limitada. Por que seu projeto deve ser selecionado?', type: 'textarea' },
    { id: 'maioresDesafios', label: 'Descreva brevemente quais são os maiores desafios que você enfrenta atualmente:', type: 'textarea' },
  ];

  const totalSteps = steps.length;
  const currentStepData = steps[currentStep];

  const isCurrentStepValid = () => {
    const val = (data as any)[currentStepData.id];
    return val && val.toString().trim().length > 0;
  };

  return (
    <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-900">
        <div 
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-700 ease-out" 
          style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
        />
      </div>

      <div className="w-full max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="mb-10 flex items-center gap-4 text-indigo-500 font-mono text-sm uppercase tracking-wider">
          <span>Questão {currentStep + 1} de {totalSteps}</span>
          <div className="h-[1px] flex-1 bg-slate-800"></div>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight">
          {currentStepData.label}
        </h2>

        {/* Input Types Render */}
        <div className="min-h-[120px]">
          {currentStepData.type === 'text' || currentStepData.type === 'email' || currentStepData.type === 'tel' ? (
            <input 
              autoFocus
              type={currentStepData.type}
              placeholder={currentStepData.placeholder || 'Digite sua resposta aqui...'}
              className="w-full bg-transparent border-b-2 border-slate-800 py-4 text-2xl text-indigo-400 placeholder:text-slate-700 focus:outline-none focus:border-indigo-500 transition-all"
              value={(data as any)[currentStepData.id]}
              onChange={(e) => updateData(currentStepData.id as keyof FormData, e.target.value)}
            />
          ) : currentStepData.type === 'textarea' ? (
            <textarea
              autoFocus
              placeholder="Digite aqui..."
              className="w-full bg-transparent border-b-2 border-slate-800 py-4 text-xl text-indigo-400 placeholder:text-slate-700 focus:outline-none focus:border-indigo-500 transition-all h-32 resize-none"
              value={(data as any)[currentStepData.id]}
              onChange={(e) => updateData(currentStepData.id as keyof FormData, e.target.value)}
            />
          ) : currentStepData.type === 'radio' ? (
            <div className="grid grid-cols-1 gap-3 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
              {currentStepData.options?.map((opt, i) => (
                <button
                  key={opt}
                  onClick={() => {
                    updateData(currentStepData.id as keyof FormData, opt);
                    // Pequeno delay para efeito visual antes de avançar
                    setTimeout(next, 250);
                  }}
                  className={`group flex items-center w-full p-4 rounded-lg border-2 text-left transition-all duration-200 ${
                    (data as any)[currentStepData.id] === opt 
                      ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.2)]' 
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600 hover:bg-slate-800'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full border flex items-center justify-center text-[10px] mr-4 transition-colors ${
                     (data as any)[currentStepData.id] === opt 
                     ? 'border-indigo-500 bg-indigo-500 text-white'
                     : 'border-slate-600 text-slate-600 group-hover:border-slate-400'
                  }`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="font-medium text-lg">{opt}</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Footer Controls */}
        <div className="mt-12 flex items-center gap-6">
          <button 
            disabled={!isCurrentStepValid() || loading}
            onClick={next}
            className={`px-8 py-4 rounded-lg font-bold flex items-center gap-2 transition-all text-lg ${
              isCurrentStepValid() 
                ? 'bg-white text-slate-900 hover:bg-slate-200 shadow-[0_0_20px_rgba(255,255,255,0.1)]' 
                : 'bg-slate-800 text-slate-600 cursor-not-allowed'
            }`}
          >
            {loading ? 'Analisando perfil...' : currentStep === totalSteps - 1 ? 'Finalizar' : 'Continuar'}
            {!loading && <span className="text-xs opacity-50 font-normal ml-2 hidden md:inline">↵ Enter</span>}
          </button>
          
          <div className="flex gap-1">
            <button 
              onClick={prev}
              disabled={currentStep === 0}
              className="p-3 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-white disabled:opacity-0 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" /></svg>
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 text-[10px] uppercase tracking-widest text-slate-700 font-bold">
        Blend AI Universe
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(30, 41, 59, 0.5);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(79, 70, 229, 0.5);
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default QualificationForm;
