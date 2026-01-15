
import React from 'react';
import { Send } from 'lucide-react';

const CTASection: React.FC = () => {
  return (
    <section id="contato" className="py-24 bg-blue-700 relative overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/10 pointer-events-none"></div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white">
        <h2 className="text-4xl font-bold mb-8">Sua obra não precisa virar um problema.</h2>
        <p className="text-xl mb-12 text-blue-100 font-light leading-relaxed">
          Clique no botão abaixo e receba uma avaliação inicial do seu projeto ou da sua obra em Sete Lagoas e região. Vamos resolver de verdade.
        </p>

        <a href="https://wa.me/5531995453632" target="_blank" rel="noopener noreferrer" className="bg-white text-blue-700 px-10 py-5 rounded-2xl text-xl font-bold hover:bg-blue-50 transition-all shadow-2xl flex items-center justify-center gap-3 mx-auto group w-fit">
          QUERO FALAR COM UM ENGENHEIRO AGORA
          <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </a>

        <p className="mt-8 text-blue-200 text-sm font-medium">
          Atendimento personalizado direto com o engenheiro responsável.
        </p>
      </div>
    </section>
  );
};

export default CTASection;
