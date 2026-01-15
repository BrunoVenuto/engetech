
import React from 'react';
import { HardHat, Instagram, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-blue-700 p-2 rounded-lg">
                <HardHat className="text-white w-5 h-5" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                Enge<span className="text-blue-500">Tech</span>
              </span>
            </div>
            <p className="text-slate-400 font-light max-w-sm leading-relaxed">
              Transformando a engenharia civil em uma experiência de segurança e controle. Foco total em autoridade técnica e resultados de alto padrão em Sete Lagoas e região.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-slate-500">Contato</h4>
            <ul className="space-y-4 text-slate-300">
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-blue-500" />
                <span>contato@engetech.eng.br</span>
              </li>
              <li>Sete Lagoas - MG</li>
              <li className="font-bold text-white">Cuidamos da sua obra 24/7.</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-slate-500">Siga-nos</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-blue-700 transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-blue-700 transition-all">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
          <p>© 2024 EngeTech Engenharia Civil. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
