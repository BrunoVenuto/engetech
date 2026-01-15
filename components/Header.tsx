
import React from 'react';
import { HardHat } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="bg-slate-900 p-2 rounded-lg">
              <HardHat className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-slate-900 tracking-tight">
              Enge<span className="text-blue-700">Tech</span>
            </span>
          </div>

          <nav className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
            <a href="#problema" className="hover:text-blue-700 transition-colors">Dores</a>
            <a href="#solucao" className="hover:text-blue-700 transition-colors">Solução</a>
            <a href="#beneficios" className="hover:text-blue-700 transition-colors">Benefícios</a>
            <a href="#faq" className="hover:text-blue-700 transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center">
            <a
              href="https://wa.me/5531995453632"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 text-white px-4 py-2 md:px-6 md:py-2.5 rounded-full text-xs md:text-sm font-semibold hover:bg-slate-800 transition-all shadow-sm whitespace-nowrap"
            >
              <span className="md:hidden">Falar Agora</span>
              <span className="hidden md:inline">Fale com Engenheiro</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
