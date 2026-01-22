import React from 'react';
import { FadeIn } from '../components/FadeIn';
import { Quote } from 'lucide-react';
import { Testimonial } from '../types';

const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    clientName: 'Roberto & Ana Souza',
    role: 'Proprietários de Phantom 400',
    quote: 'A melhor compra da nossa vida. O atendimento do Santa Cristina Group não terminou na entrega das chaves; eles nos ensinaram a viver o mar.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: '2',
    clientName: 'Carlos Mendes',
    role: 'Colecionador de Jet Skis',
    quote: 'Experiência impecável do começo ao fim. A equipe entendeu exatamente minha necessidade de adrenalina e segurança.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
  }
];

export const Experiences: React.FC = () => {
  return (
    <div className="min-h-screen bg-luxury-black">
      
      {/* Header Video/Image */}
      <div className="relative h-[60vh]">
        <img 
          src="https://images.unsplash.com/photo-1544669387-a222db2a2b7f?q=80&w=1920&auto=format&fit=crop" // Lifestyle/Party on boat
          alt="Lifestyle" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-luxury-black/60 flex items-center justify-center">
           <FadeIn>
             <h1 className="font-serif text-5xl md:text-7xl text-white text-center">
               Memórias <span className="italic text-luxury-gold">Inesquecíveis</span>
             </h1>
           </FadeIn>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-24">
        
        <div className="grid md:grid-cols-2 gap-20 items-center mb-32">
          <FadeIn>
             <p className="text-luxury-gold uppercase tracking-widest text-sm mb-4">Santa Cristina Lifestyle</p>
             <h2 className="font-serif text-4xl text-white mb-8">Mais do que navegar. Viver.</h2>
             <p className="text-gray-400 text-lg font-light leading-relaxed mb-6">
               Adquirir uma embarcação conosco é entrar para um clube exclusivo. Organizamos regatas, encontros gastronômicos em alto mar e oferecemos suporte completo de concierge náutico.
             </p>
             <p className="text-gray-400 text-lg font-light leading-relaxed">
               Cuidamos da burocracia, da marina e da manutenção. Sua única preocupação deve ser escolher o destino e abrir o champanhe.
             </p>
          </FadeIn>
          <FadeIn delay={200} className="grid grid-cols-2 gap-4">
             <img src="https://images.unsplash.com/photo-1605218457316-aa3c346a0601?q=80&w=600&auto=format&fit=crop" className="rounded-sm mt-12 w-full h-64 object-cover" alt="Sailing Lifestyle" />
             <img src="https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=600&auto=format&fit=crop" className="rounded-sm w-full h-64 object-cover" alt="Luxury Detail" />
          </FadeIn>
        </div>

        {/* Testimonials */}
        <div className="border-t border-white/10 pt-20">
          <h3 className="font-serif text-3xl text-center text-white mb-16">Histórias Reais</h3>
          <div className="grid md:grid-cols-2 gap-12">
            {TESTIMONIALS.map((t, idx) => (
              <FadeIn key={t.id} delay={idx * 200}>
                <div className="bg-white/5 p-10 rounded-sm relative border border-white/5 hover:border-luxury-gold/30 transition-colors">
                  <Quote className="absolute top-8 left-8 text-luxury-gold opacity-20 h-12 w-12" />
                  <p className="text-gray-300 italic text-lg mb-8 relative z-10">"{t.quote}"</p>
                  <div className="flex items-center gap-4">
                    <img src={t.image} alt={t.clientName} className="w-12 h-12 rounded-full object-cover grayscale" />
                    <div>
                      <p className="text-white font-serif text-lg">{t.clientName}</p>
                      <p className="text-luxury-gold text-xs uppercase tracking-widest">{t.role}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};