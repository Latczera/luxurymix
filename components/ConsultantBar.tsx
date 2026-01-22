import React from 'react';
import { Button } from './Button';
import { FadeIn } from './FadeIn';
import { MessageSquare, Phone } from 'lucide-react';

export const ConsultantBar: React.FC<{ title?: string }> = ({ title = "Atendimento Exclusivo" }) => {
  const consultants = [
    {
      name: "Luiz",
      role: "Consultor Náutico",
      phone: "(15) 99840-0457",
      whatsapp: "5515998400457",
      image: "https://ui-avatars.com/api/?name=Luiz&background=0a0a0a&color=d4af37&font-size=0.4" // Placeholder elegante
    },
    {
      name: "Vitor",
      role: "Consultor Náutico",
      phone: "(15) 98813-0875",
      whatsapp: "5515988130875",
      image: "https://ui-avatars.com/api/?name=Vitor&background=0a0a0a&color=d4af37&font-size=0.4"
    }
  ];

  return (
    <section className="py-20 border-t border-white/5 bg-gradient-to-b from-luxury-black to-luxury-charcoal">
      <div className="container mx-auto px-6">
        <FadeIn>
          <h3 className="font-serif text-3xl text-white text-center mb-12">{title}</h3>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {consultants.map((consultant, idx) => (
            <FadeIn key={idx} delay={idx * 150} className="h-full">
              <div className="group relative h-full bg-black/40 border border-white/5 p-8 flex flex-col items-center text-center hover:border-luxury-gold/30 transition-all duration-500 rounded-sm">
                
                {/* Micro interaction: Background Glow */}
                <div className="absolute inset-0 bg-luxury-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl" />

                <div className="relative z-10">
                  <div className="w-20 h-20 rounded-full border border-luxury-gold/20 p-1 mx-auto mb-6 group-hover:border-luxury-gold transition-colors duration-500">
                    <img src={consultant.image} alt={consultant.name} className="w-full h-full rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                  </div>
                  
                  <h4 className="font-serif text-2xl text-white mb-2">{consultant.name}</h4>
                  <p className="text-gray-500 text-xs uppercase tracking-widest mb-6">{consultant.role}</p>

                  <div className="flex flex-col gap-4 w-full">
                    <Button 
                      href={`https://wa.me/${consultant.whatsapp}?text=Olá ${consultant.name}, tenho interesse em uma embarcação.`}
                      variant="whatsapp"
                      className="w-full justify-center"
                      icon={<MessageSquare size={16} />}
                    >
                      Falar via WhatsApp
                    </Button>
                  </div>
                  
                  <div className="mt-4 flex items-center justify-center gap-2 text-gray-500 text-sm opacity-60 group-hover:opacity-100 transition-opacity">
                    <Phone size={12} />
                    <span>{consultant.phone}</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};