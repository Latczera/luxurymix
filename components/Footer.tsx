import React from 'react';
import { NavLink } from 'react-router-dom';
import { Anchor, Instagram, Facebook } from 'lucide-react';
import { Button } from './Button';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-luxury-black border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12 mb-16">
          
          <div className="text-center md:text-left">
             <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
                <Anchor className="text-luxury-gold h-5 w-5" />
                <span className="font-serif text-lg tracking-widest text-white uppercase">
                  Santa Cristina
                </span>
             </div>
             <p className="text-gray-500 text-sm max-w-xs font-light leading-relaxed">
               Redefinindo o padrão de luxo náutico. <br/>
               Experiências que ficam para sempre.
             </p>
          </div>

          <div className="flex gap-12 text-sm tracking-wider uppercase text-gray-400">
            <div className="flex flex-col gap-4">
              <NavLink to="/highlight" className="text-luxury-gold hover:text-white transition-colors">Destaque da Semana</NavLink>
              <NavLink to="/yachts" className="hover:text-luxury-gold transition-colors">Iates</NavLink>
              <NavLink to="/jetskis" className="hover:text-luxury-gold transition-colors">Jet Skis</NavLink>
            </div>
            <div className="flex flex-col gap-4">
              <NavLink to="/experiences" className="hover:text-luxury-gold transition-colors">Experiências</NavLink>
              <NavLink to="/contact" className="hover:text-luxury-gold transition-colors">Contato</NavLink>
            </div>
          </div>

          <div className="text-center md:text-right flex flex-col items-center md:items-end gap-6">
             <div className="flex gap-4 justify-center md:justify-end">
               <a href="#" className="p-2 border border-white/10 rounded-full hover:border-luxury-gold hover:text-luxury-gold transition-all text-gray-400">
                 <Instagram size={18} />
               </a>
               <a href="#" className="p-2 border border-white/10 rounded-full hover:border-luxury-gold hover:text-luxury-gold transition-all text-gray-400">
                 <Facebook size={18} />
               </a>
             </div>
             <Button to="/contact" variant="secondary" className="text-xs py-2 px-6 min-w-0">
                Fale Conosco
             </Button>
          </div>

        </div>

        <div className="mt-20 border-t border-white/5 pt-8 text-center text-xs text-gray-600 tracking-wider">
          <p>&copy; {new Date().getFullYear()} Santa Cristina Luxury Group. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};