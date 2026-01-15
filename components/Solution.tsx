
import React from 'react';
import { CheckCircle2, Search, FileText, MessageSquare } from 'lucide-react';

const Solution: React.FC = () => {
  const solutions = [
    {
      icon: <Search className="text-blue-600" />,
      text: "Acompanha sua obra de perto"
    },
    {
      icon: <FileText className="text-blue-600" />,
      text: "Cuida do seu projeto com responsabilidade"
    },
    {
      icon: <MessageSquare className="text-blue-600" />,
      text: "Explica tudo de forma simples e direta"
    },
    {
      icon: <CheckCircle2 className="text-blue-600" />,
      text: "Resolve antes do problema aparecer"
    }
  ];

  return (
    <section id="solucao" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative order-2 lg:order-1 w-full">
            <img
              src="https://images.unsplash.com/photo-1541976590-713941681591?auto=format&fit=crop&q=80&w=1000"
              alt="Engenheiro trabalhando em obra"
              className="w-full h-auto rounded-3xl shadow-2xl relative z-10"
            />
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-50 rounded-full -z-0"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-slate-100 rounded-full -z-0"></div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 leading-tight">
              É exatamente para evitar tudo isso que a <span className="text-blue-700">EngeTech</span> existe.
            </h2>
            <p className="text-lg text-slate-600 mb-10 font-light">
              Aqui, você conta com um engenheiro civil que tira o peso das decisões técnicas dos seus ombros.
            </p>

            <div className="space-y-6 mb-12">
              {solutions.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex-shrink-0">{item.icon}</div>
                  <span className="text-slate-900 font-semibold">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="bg-blue-700 p-8 rounded-2xl text-white">
              <p className="text-xl font-medium leading-relaxed italic">
                "Você não fica perdido. Você não fica no escuro. Você sabe exatamente o que está sendo feito e por quê."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;
