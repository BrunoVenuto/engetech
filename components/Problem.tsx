
import React from 'react';
import { AlertCircle, XCircle, TrendingDown, Clock } from 'lucide-react';

const Problem: React.FC = () => {
  const painPoints = [
    {
      icon: <XCircle className="text-red-500" />,
      title: "Confiança no profissional errado",
      desc: "Muita gente confia apenas no 'boca a boca' e acaba com problemas estruturais graves."
    },
    {
      icon: <Clock className="text-red-500" />,
      title: "Falta de acompanhamento",
      desc: "Obra sem engenheiro é obra que para, atrasa e gera estresse diário."
    },
    {
      icon: <AlertCircle className="text-red-500" />,
      title: "Erros invisíveis no início",
      desc: "Deixar passar erros na fundação ou projeto custa 10x mais para consertar depois."
    },
    {
      icon: <TrendingDown className="text-red-500" />,
      title: "Gastos acima do planejado",
      desc: "Sem planejamento técnico, o orçamento vira um buraco sem fundo."
    }
  ];

  return (
    <section id="problema" className="py-24 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">
            Construir ou reformar parece simples… <span className="text-slate-400 font-light">até começar.</span>
          </h2>
          <p className="text-lg text-slate-600 mb-4">
            Você quer fazer certo, mas surgem dúvidas o tempo todo. 
            <br className="hidden md:block" />
            <span className="italic">“Por onde eu começo?”, “Será que isso vai dar problema?”, “E se eu gastar mais do que devia?”</span>
          </p>
          <div className="w-20 h-1.5 bg-red-500 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {painPoints.map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-all">
              <div className="mb-6">{item.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-slate-900 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-lg">
            <h4 className="text-2xl font-bold mb-2">O resultado é sempre o mesmo:</h4>
            <p className="text-slate-300 font-light italic text-lg">
              Atraso, estresse e dor de cabeça que poderiam ter sido evitados.
            </p>
          </div>
          <div className="text-center md:text-right">
            <span className="block text-4xl font-bold text-blue-400 mb-1">Evite Isso.</span>
            <span className="text-slate-400 text-sm uppercase tracking-widest font-bold">Role para ver a solução</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
