
import React from 'react';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const quotes = [
    {
      text: "Quero alguém que resolva tudo e eu não precise estar lá todo dia.",
      author: "Empresário Local",
      category: "Gestão Total"
    },
    {
      text: "Não quero dor de cabeça com obra nem surpresas no orçamento.",
      author: "Proprietário Residencial",
      category: "Economia e Planejamento"
    },
    {
      text: "Preciso de alguém de confiança para assinar e acompanhar de verdade.",
      author: "Investidor Imobiliário",
      category: "Segurança Jurídica"
    },
    {
      text: "Quero fazer certo desde o começo para não ter que quebrar depois.",
      author: "Arquiteta Parceira",
      category: "Qualidade Técnica"
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">O que nossos clientes buscam</h2>
          <p className="text-slate-600 font-light">O padrão de quem chega até a EngeTech — e o que entregamos todos os dias.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {quotes.map((quote, idx) => (
            <div key={idx} className="p-8 bg-slate-50 rounded-2xl border border-slate-100 relative">
              <Quote className="absolute top-6 right-6 text-slate-200" size={48} />
              <div className="mb-4 inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold uppercase tracking-widest">
                {quote.category}
              </div>
              <p className="text-xl text-slate-700 italic font-medium mb-6 leading-relaxed relative z-10">
                “{quote.text}”
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-300 rounded-full flex items-center justify-center text-slate-600 font-bold uppercase text-xs">
                  {quote.author.charAt(0)}
                </div>
                <span className="text-slate-900 font-bold text-sm">{quote.author}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-500 font-light max-w-2xl mx-auto">
            Essas são as dores que resolvemos. Nosso foco é 100% na tranquilidade do proprietário e na excelência técnica da construção.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
