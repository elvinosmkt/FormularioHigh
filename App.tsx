
import React, { useState, useEffect } from 'react';
import QualificationForm from './components/QualificationForm';
import { AppView, ScoreResult } from './types';

// Link atualizado para o Calendly
const CALENDLY_URL = "https://calendly.com/alexandre-benitess"; 

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.FORM);
  const [result, setResult] = useState<ScoreResult | null>(null);

  const handleFormComplete = (scoreResult: ScoreResult) => {
    setResult(scoreResult);
    setView(AppView.RESULT);
  };

  const handleRestart = () => {
    setResult(null);
    setView(AppView.FORM);
  };

  // Redirecionamento automático se aprovado
  useEffect(() => {
    if (view === AppView.RESULT && result?.passed) {
      const timer = setTimeout(() => {
        window.location.href = CALENDLY_URL;
      }, 3000); // 3 segundos para ler a mensagem de sucesso antes de ir
      return () => clearTimeout(timer);
    }
  }, [view, result]);

  if (view === AppView.FORM) {
    return <QualificationForm onComplete={handleFormComplete} onCancel={() => {}} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-slate-950">
      {result?.passed ? (
        <div className="max-w-xl w-full bg-slate-900 border border-emerald-500/30 p-12 rounded-3xl text-center shadow-2xl animate-fade-in">
          <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-8 text-4xl">
            🚀
          </div>
          <h2 className="text-4xl font-bold text-white mb-6 tracking-tight">Perfil Aprovado!</h2>
          <p className="text-slate-300 mb-8 text-lg">
            Identificamos um alto potencial no seu projeto.
            <br />
            Você está sendo redirecionado para nossa agenda oficial...
          </p>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 animate-[progress_3s_ease-in-out_forwards]" style={{ width: '0%' }}></div>
          </div>
          <p className="mt-4 text-xs text-slate-500">Se não for redirecionado, <a href={CALENDLY_URL} className="text-emerald-400 underline">clique aqui</a>.</p>
        </div>
      ) : (
        <div className="max-w-xl w-full bg-slate-900 border border-slate-800 p-12 rounded-3xl text-center shadow-xl animate-fade-in">
          <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-8 text-4xl">
            🤝
          </div>
          <h2 className="text-3xl font-bold text-white mb-6">Obrigado pelo interesse</h2>
          <p className="text-slate-400 mb-8 leading-relaxed">
            Neste momento, nosso modelo de mentoria e desenvolvimento não é o encaixe ideal para o estágio atual do seu projeto.
          </p>
          <p className="text-slate-400 mb-10 text-sm">
            Focamos em operações que já possuem validação ou orçamento consolidado para escala imediata.
          </p>
          <button 
            onClick={handleRestart}
            className="text-slate-500 text-sm hover:underline"
          >
            Voltar ao início
          </button>
        </div>
      )}
      <style>{`
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default App;
