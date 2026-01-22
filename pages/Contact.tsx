import React from 'react';
import { FadeIn } from '../components/FadeIn';
import { Button } from '../components/Button';
import { ConsultantBar } from '../components/ConsultantBar';
import { Phone, Mail } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-luxury-black pt-32 pb-20">
      
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-10">
          <FadeIn>
            <h1 className="font-serif text-5xl text-white mb-6">Fale com Especialistas</h1>
            <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto">
              Nossa equipe está pronta para oferecer um atendimento discreto, personalizado e de alto padrão.
            </p>
          </FadeIn>
        </div>

        {/* Consultants Section */}
        <ConsultantBar title="Seu canal direto" />

        {/* Form & Info Split */}
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-24 border-t border-white/10 pt-20 mt-12">
          
          {/* Institutional Info */}
          <FadeIn direction="right" className="lg:col-span-1">
             <h3 className="font-serif text-2xl text-white mb-8">Contato Institucional</h3>
             
             <div className="space-y-8">
               <div className="flex items-start gap-4">
                 <div className="p-3 bg-white/5 rounded-full text-luxury-gold border border-white/5">
                   <Mail size={20} />
                 </div>
                 <div>
                   <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Email</p>
                   <p className="text-white font-light">luxurygroupsantacristina@gmail.com</p>
                 </div>
               </div>

               <div className="flex items-start gap-4">
                 <div className="p-3 bg-white/5 rounded-full text-luxury-gold border border-white/5">
                   <Phone size={20} />
                 </div>
                 <div>
                   <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Telefone / WhatsApp</p>
                   <p className="text-white font-light">+55 (15) 99840-0457</p>
                 </div>
               </div>
             </div>
          </FadeIn>

          {/* Form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>

        </div>

      </div>
    </div>
  );
};

const ContactForm: React.FC = () => {
  return (
    <FadeIn direction="left">
      <form className="space-y-6 bg-white/5 p-8 md:p-12 rounded border border-white/5">
        <h3 className="font-serif text-2xl text-white mb-6">Solicitar Atendimento via E-mail</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs text-luxury-gold uppercase tracking-widest">Nome</label>
            <input type="text" className="w-full bg-black/40 border border-white/10 p-4 text-white focus:border-luxury-gold outline-none transition-colors rounded-sm" />
          </div>
          <div className="space-y-2">
            <label className="text-xs text-luxury-gold uppercase tracking-widest">WhatsApp</label>
            <input type="tel" className="w-full bg-black/40 border border-white/10 p-4 text-white focus:border-luxury-gold outline-none transition-colors rounded-sm" />
          </div>
        </div>

        <div className="space-y-2">
            <label className="text-xs text-luxury-gold uppercase tracking-widest">E-mail</label>
            <input type="email" className="w-full bg-black/40 border border-white/10 p-4 text-white focus:border-luxury-gold outline-none transition-colors rounded-sm" />
        </div>

        <div className="space-y-2">
            <label className="text-xs text-luxury-gold uppercase tracking-widest">Interesse</label>
            <select className="w-full bg-black/40 border border-white/10 p-4 text-white focus:border-luxury-gold outline-none transition-colors rounded-sm appearance-none">
              <option>Iates</option>
              <option>Lanchas</option>
              <option>Jet Skis</option>
              <option>Experiências</option>
            </select>
        </div>

        <div className="space-y-2">
            <label className="text-xs text-luxury-gold uppercase tracking-widest">Mensagem</label>
            <textarea rows={4} className="w-full bg-black/40 border border-white/10 p-4 text-white focus:border-luxury-gold outline-none transition-colors rounded-sm"></textarea>
        </div>

        <Button className="w-full">
          Enviar Solicitação
        </Button>

      </form>
    </FadeIn>
  )
}