
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Você atende apenas Sete Lagoas?",
      a: "Atendo Sete Lagoas e toda a região metropolitana e cidades vizinhas. Se sua obra está no entorno, podemos conversar."
    },
    {
      q: "Você faz acompanhamento de obra?",
      a: "Sim. O acompanhamento é um dos pilares da EngeTech. Ele garante que tudo seja feito seguindo as normas técnicas, evitando desperdícios e prejuízos futuros."
    },
    {
      q: "Você faz projetos também?",
      a: "Com certeza. Projetos estruturais, hidráulicos e elétricos bem feitos são a base para uma obra tranquila, econômica e segura."
    },
    {
      q: "Como funciona a avaliação inicial?",
      a: "Analisamos seu projeto atual ou as necessidades da sua obra e entregamos um parecer técnico sobre viabilidade, riscos e pontos de economia."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center underline decoration-blue-200 underline-offset-8">Perguntas Frequentes</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden">
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
              >
                <span className="font-bold text-slate-900">{faq.q}</span>
                {openIndex === idx ? <ChevronUp className="text-blue-700" /> : <ChevronDown className="text-slate-400" />}
              </button>
              {openIndex === idx && (
                <div className="p-6 pt-0 text-slate-600 leading-relaxed font-light border-t border-slate-50">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
