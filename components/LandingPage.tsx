
import React from 'react';
import { CheckIcon, CrossIcon } from '../constants';

interface LandingPageProps {
  onStart: () => void;
}

const SectionTitle: React.FC<{ children: React.ReactNode; subtitle?: string }> = ({ children, subtitle }) => (
  <div className="text-center mb-12">
    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{children}</h2>
    {subtitle && <p className="text-slate-400 max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden pt-20">
        <div className="absolute inset-0 hero-bg z-0" />
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-slate-700 bg-slate-800/50 text-slate-300 text-sm font-medium mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-indigo-500 mr-2"></span>
            Processo Seletivo Aberto - Análise Estratégica
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight tracking-tight">
            Implementação de IA e <br />
            <span className="gradient-text">Software Sob Medida</span>
          </h1>
          
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Diagnóstico, roadmap e execução prática para automatizar processos, reduzir custo e escalar operações reais.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 text-left max-w-3xl mx-auto">
            {[
              "Agentes de IA para vendas e atendimento",
              "Automação de processos e integrações",
              "Desenvolvimento de software sob medida"
            ].map((bullet, i) => (
              <div key={i} className="flex items-center space-x-2 bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                <CheckIcon />
                <span className="text-sm font-medium text-slate-200">{bullet}</span>
              </div>
            ))}
          </div>

          <button 
            onClick={onStart}
            className="group relative px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg transition-all transform hover:scale-105 shadow-xl shadow-indigo-500/20"
          >
            Aplicar para Diagnóstico
            <span className="ml-2 transition-transform group-hover:translate-x-1 inline-block">→</span>
          </button>
          
          <p className="mt-6 text-slate-500 text-sm">
            Este processo é seletivo. Aplicações passam por análise rigorosa.
          </p>
        </div>
      </section>

      {/* Para quem é / não é */}
      <section className="py-24 px-4 bg-slate-900/50">
        <div className="max-w-5xl mx-auto">
          <SectionTitle>Perfil do Parceiro Ideal</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-emerald-400 mb-6 flex items-center">
                <div className="p-1 rounded-full bg-emerald-400/10 mr-3"><CheckIcon /></div>
                Para quem é:
              </h3>
              <ul className="space-y-4">
                {[
                  "Donos e gestores de empresas",
                  "Negócios com operação ativa",
                  "Quem tem urgência em resolver gargalos",
                  "Quem pode investir em solução real"
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-slate-300">
                    <span className="mr-2 mt-1">•</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl opacity-60">
              <h3 className="text-xl font-bold text-rose-400 mb-6 flex items-center">
                <div className="p-1 rounded-full bg-rose-400/10 mr-3"><CrossIcon /></div>
                Para quem NÃO é:
              </h3>
              <ul className="space-y-4">
                {[
                  "Curiosos sobre IA",
                  "Estudantes buscando aprender do zero",
                  "Quem procura curso barato",
                  "Quem não pretende investir"
                ].map((item, i) => (
                  <li key={i} className="flex items-start text-slate-400">
                    <span className="mr-2 mt-1">•</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <SectionTitle subtitle="Sem promessa vaga. Sem enrolação. Um processo focado em resultados tangíveis.">
            O Processo Blend
          </SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {[
              { step: "01", title: "Aplicação", desc: "Você responde um formulário para entendermos seu negócio." },
              { step: "02", title: "Validação", desc: "Analisamos se conseguimos ajudar de forma prática." },
              { step: "03", title: "Diagnóstico", desc: "Call estratégica para mapear gargalos e soluções." },
              { step: "04", title: "Proposta", desc: "Apresentamos o plano de implementação real." }
            ].map((step, i) => (
              <div key={i} className="relative group p-6 bg-slate-900 border border-slate-800 rounded-xl transition-all hover:border-indigo-500/50">
                <div className="text-indigo-500 font-bold text-sm mb-4">PASSO {step.step}</div>
                <h4 className="text-xl font-bold text-white mb-2">{step.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* O que entregamos */}
      <section className="py-24 px-4 bg-indigo-900/10">
        <div className="max-w-5xl mx-auto">
          <SectionTitle>Autoridade e Entrega</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              {[
                { t: "Diagnóstico profundo", d: "Entendemos a raiz do problema antes de propor tecnologia." },
                { t: "Roadmap personalizado", d: "Um guia passo a passo do que construir e quando." },
                { t: "Implementação assistida", d: "Nossa equipe coloca a mão na massa com você." },
                { t: "Acompanhamento contínuo", d: "Otimização pós-entrega para garantir o ROI." }
              ].map((item, i) => (
                <div key={i} className="flex space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white">
                    {i + 1}
                  </div>
                  <div>
                    <h5 className="font-bold text-white">{item.t}</h5>
                    <p className="text-slate-400 text-sm">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-700 shadow-2xl">
              <h4 className="text-2xl font-bold text-white mb-4">Nossa Missão</h4>
              <p className="text-slate-300 italic mb-6">
                "Não vendemos cursos genéricos ou ferramentas milagrosas. Trabalhamos com a aplicação real de tecnologia para resolver problemas que drenam o lucro da sua empresa."
              </p>
              <div className="flex items-center space-x-3 text-sm text-slate-400">
                <div className="w-10 h-10 rounded-full bg-slate-700"></div>
                <div>
                  <div className="font-bold text-white">Equipe Blend</div>
                  <div>Engenharia e IA</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 text-center">
        <div className="max-w-3xl mx-auto bg-gradient-to-b from-slate-900 to-slate-950 p-12 rounded-3xl border border-slate-800 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-6">Pronto para o próximo nível?</h2>
          <p className="text-slate-300 mb-10 text-lg">
            Se você acredita que IA e software podem resolver problemas reais no seu negócio, aplique abaixo. Se aprovado, você será direcionado para o agendamento da call.
          </p>
          <button 
            onClick={onStart}
            className="px-10 py-5 bg-white text-slate-950 font-black rounded-lg hover:bg-slate-200 transition-all flex items-center justify-center mx-auto"
          >
            👉 APLICAR PARA DIAGNÓSTICO
          </button>
        </div>
      </section>

      <footer className="py-12 border-t border-slate-900 text-center text-slate-500 text-sm">
        &copy; {new Date().getFullYear()} Blend AI Implementation. Todos os direitos reservados.
      </footer>
    </div>
  );
};

export default LandingPage;
