
import React from 'react';
import { Coffee, PencilRuler, Handshake } from 'lucide-react';

const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: <Coffee size={32} className="text-blue-600" />,
      title: "Mais Tranquilidade na Obra",
      desc: "Você não precisa se preocupar com cada detalhe. O acompanhamento profissional evita erros, retrabalho e decisões erradas."
    },
    {
      icon: <PencilRuler size={32} className="text-blue-600" />,
      title: "Projeto Bem Feito desde o Início",
      desc: "Um bom projeto economiza tempo e dinheiro. Tudo é pensado antes para sua obra fluir melhor e sem interrupções."
    },
    {
      icon: <Handshake size={32} className="text-blue-600" />,
      title: "Confiança em cada etapa",
      desc: "Você sabe exatamente o que está acontecendo. Sem surpresas, sem promessas vazias e com total transparência técnica."
    }
  ];

  return (
    <section id="beneficios" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Por que escolher a EngeTech?</h2>
          <p className="text-slate-400 text-lg font-light">Autoridade técnica para resultados reais.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="bg-slate-800/50 p-10 rounded-3xl border border-slate-700 hover:border-blue-500/50 transition-all group">
              <div className="w-16 h-16 bg-blue-900/30 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all text-blue-400">
                {benefit.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{benefit.title}</h3>
              <p className="text-slate-400 leading-relaxed font-light">
                {benefit.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
