import React from 'react';
import { PageRoute } from '../types';
import { Facebook, Linkedin, Instagram, Mail, Phone, MapPin, Settings, ShieldCheck } from 'lucide-react';

interface FooterProps {
  navigate: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer className="bg-termo-dark text-white pt-20 pb-10 border-t-4 border-termo-yellow">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          <div>
            <div className="flex items-center mb-6">
              <span className="text-xl font-display font-bold tracking-widest text-white">
                TERMO<span className="text-termo-yellow">SINTER</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Indústria brasileira referência em metalurgia do pó. Inovação, qualidade e precisão em cada componente produzido desde 1953.
            </p>
            <div className="flex space-x-4">
              <span className="text-gray-400 hover:text-termo-yellow transition-colors cursor-pointer" aria-label="LinkedIn"><Linkedin size={20} /></span>
              <span className="text-gray-400 hover:text-termo-yellow transition-colors cursor-pointer" aria-label="Instagram"><Instagram size={20} /></span>
              <span className="text-gray-400 hover:text-termo-yellow transition-colors cursor-pointer" aria-label="Facebook"><Facebook size={20} /></span>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-termo-yellow">Navegação</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><button onClick={() => navigate(PageRoute.HOME)} className="hover:text-white transition-colors">Início</button></li>
              <li><button onClick={() => navigate(PageRoute.CATALOG)} className="hover:text-white transition-colors">Catálogo de Produtos</button></li>
              <li><button onClick={() => navigate(PageRoute.ABOUT)} className="hover:text-white transition-colors">A Empresa</button></li>
              <li className="pt-2">
                <a
                  href="https://termosinter.ind.br/admin/auth"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-700 hover:text-termo-yellow transition-colors"
                  aria-label="Acesso Administrativo"
                >
                  <Settings size={16} />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-termo-yellow">Contato</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-termo-yellow shrink-0 mt-1" />
                <span>Rua Milton José Nunes Fernandes, 1.500 Chácara Santa Maria<br />Guaratinguetá - São Paulo, SP - Brasil</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-termo-yellow shrink-0" />
                <a
                  href="tel:+551131221146"
                  className="hover:text-white transition-colors"
                  aria-label="Ligar para +55 (11) 3122-1146"
                >
                  +55 (11) 3122-1146
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-termo-yellow shrink-0" />
                <a
                  href="mailto:luciano@termosinter.com.br"
                  className="hover:text-white transition-colors"
                  aria-label="Enviar email para luciano@termosinter.com.br"
                >
                  luciano@termosinter.com.br
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6 text-termo-yellow">Certificações</h4>
            <div className="flex gap-4">
              <div className="w-16 h-16 border border-gray-700 rounded flex items-center justify-center text-xs text-gray-500 font-bold bg-gray-900">
                ISO<br />9001
              </div>
            </div>
            <div className="mt-5 relative overflow-hidden rounded-lg border border-termo-yellow/40 border-l-4 border-l-termo-yellow bg-gradient-to-br from-termo-yellow/15 via-termo-yellow/5 to-transparent p-4 shadow-lg shadow-black/20">
              <div className="flex items-center gap-2 mb-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-termo-yellow opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-termo-yellow"></span>
                </span>
                <span className="text-[11px] font-bold uppercase tracking-widest text-termo-yellow">
                  Em implementação
                </span>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck size={28} className="text-termo-yellow shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-display text-xl font-bold tracking-wide text-white leading-none mb-2">
                    IATF <span className="text-termo-yellow">16949</span>
                  </p>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Estamos implementando no <strong className="text-white">SQG da Termosinter</strong> a norma IATF 16949 para as peças de <strong className="text-white">AfterMarket</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Termosinter Indústria Metalúrgica Ltda. Todos os direitos reservados.</p>
          <div className="mt-4 md:mt-0 flex gap-6">
            <span className="hover:text-white cursor-pointer">Política de Privacidade</span>
            <span className="hover:text-white cursor-pointer">Termos de Uso</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
