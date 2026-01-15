import React from 'react';
import { ChevronRight, ShieldCheck } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-8 pb-24 lg:pt-16 lg:pb-40 bg-white">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:40px_40px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
              <ShieldCheck size={16} />
              Engenharia Civil de Alto Padrão
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] mb-6">
              ENGENHARIA PARA SUA OBRA ANDAR DO <span className="text-blue-700 underline decoration-slate-200 underline-offset-8">JEITO CERTO</span>, SEM DOR DE CABEÇA
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 mb-10 leading-relaxed font-light">
              Você não precisa entender de engenharia. Você só precisa de alguém de confiança para cuidar do seu projeto e da sua obra do começo ao fim.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://wa.me/5531995453632" target="_blank" rel="noopener noreferrer" className="bg-blue-700 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-blue-800 transition-all shadow-lg hover:shadow-blue-200 flex items-center justify-center gap-2 group w-full sm:w-auto heartbeat">
                SOLICITAR AVALIAÇÃO DO MEU PROJETO
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="mt-12 flex items-center gap-8 grayscale opacity-70">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-slate-900">Sete Lagoas</span>
                <span className="text-xs uppercase text-slate-500 font-semibold tracking-widest">Região de Atendimento</span>
              </div>
              <div className="h-10 w-px bg-slate-200"></div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-slate-900">CREA-MG</span>
                <span className="text-xs uppercase text-slate-500 font-semibold tracking-widest">Registro Profissional</span>
              </div>
            </div>
          </div>

          <div className="mt-16 lg:mt-0 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200"
                alt="Engenheiro analisando projeto em obra"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-slate-900/10"></div>
            </div>
            {/* Floating stats card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden sm:block z-20">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full text-blue-700">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <div className="text-slate-900 font-bold">100% Responsabilidade</div>
                  <div className="text-slate-500 text-sm">Acompanhamento Técnico Real</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;