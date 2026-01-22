import React from 'react';
import { FadeIn } from '../components/FadeIn';
import { ConsultantBar } from '../components/ConsultantBar';
import { Button } from '../components/Button';
import { 
  Anchor, 
  Music, 
  Navigation, 
  Speaker, 
  Sun, 
  Zap, 
  CheckCircle2, 
  Gauge, 
  Wind,
  Droplets,
  MessageSquare
} from 'lucide-react';

// Imagens ilustrativas de alta qualidade selecionadas para representar a Ventura Confort 250
const BOAT_IMAGES = {
  hero: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=1920&auto=format&fit=crop", 
  interior: "https://images.unsplash.com/photo-1621213327318-c2d4cb057393?q=80&w=1200&auto=format&fit=crop", 
  dashboard: "https://images.unsplash.com/photo-1629814461622-48245842c262?q=80&w=800&auto=format&fit=crop", 
  engine: "https://images.unsplash.com/photo-1605281317010-fe5ffe79b9b7?q=80&w=800&auto=format&fit=crop", 
  stern: "https://images.unsplash.com/photo-1580541627963-3932824f9c8f?q=80&w=800&auto=format&fit=crop" 
};

const SPECS = [
  { icon: <Zap size={20} />, label: "Mercruiser 4.5L 250 HP" },
  { icon: <Gauge size={20} />, label: "Painel Completo com Smartcraft" },
  { icon: <Music size={20} />, label: "Som Pioneer Bluetooth" },
  { icon: <Speaker size={20} />, label: "Subwoofer & Módulo Potência" },
  { icon: <CheckCircle2 size={20} />, label: "Piso em Teca EVA (Bege/Preto)" },
  { icon: <Droplets size={20} />, label: "Banheiro Fechado" },
  { icon: <Navigation size={20} />, label: "Carreta Rodo Encalhe" },
  { icon: <Sun size={20} />, label: "Toldo & Fechamento" },
  { icon: <Anchor size={20} />, label: "Guincho Elétrico & Âncora" },
  { icon: <Wind size={20} />, label: "Exaustor de Porão" },
];

export const Highlight: React.FC = () => {
  return (
    <div className="min-h-screen bg-luxury-black text-white">
      
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src={BOAT_IMAGES.hero}
            alt="Ventura Confort 250 Exterior" 
            className="w-full h-full object-cover animate-slow-zoom opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/60 via-luxury-black/20 to-luxury-black" />
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center">
          <FadeIn direction="up">
            <div className="inline-block border border-luxury-gold/50 px-6 py-2 rounded-full backdrop-blur-sm bg-black/20 mb-8">
              <span className="text-luxury-gold uppercase tracking-[0.2em] text-xs font-bold">Destaque da Semana</span>
            </div>
          </FadeIn>
          
          <FadeIn direction="up" delay={200}>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-none">
              Ventura <br />
              <span className="italic text-luxury-gold">Confort 250</span>
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={400}>
             <p className="text-gray-300 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto">
               Motorização Mercruiser 4.5L 250 HP. Acabamento premium e estado de conservação impecável.
             </p>
          </FadeIn>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
           <div className="w-[1px] h-20 bg-luxury-gold" />
        </div>
      </section>

      {/* Main Showcase */}
      <section className="py-24 bg-luxury-black relative">
        <div className="container mx-auto px-6">
          
          {/* Header Info */}
          <div className="flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-12 mb-20 gap-8">
             <FadeIn>
               <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Ventura Confort 250</h2>
               <div className="flex items-center gap-4 text-gray-400 flex-wrap">
                  <span className="uppercase tracking-widest text-sm border px-3 py-1 border-white/20 rounded">Ano 2024</span>
                  <span className="hidden md:inline w-1 h-1 rounded-full bg-luxury-gold" />
                  <span className="uppercase tracking-widest text-sm">Estado de Zero</span>
                  <span className="hidden md:inline w-1 h-1 rounded-full bg-luxury-gold" />
                  <span className="text-luxury-gold uppercase tracking-widest text-sm">Pronta Entrega</span>
               </div>
             </FadeIn>
             <FadeIn delay={200}>
               <div className="text-left md:text-right">
                 <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">Valor de Oportunidade</p>
                 <p className="font-serif text-4xl text-luxury-gold">R$ 380.000</p>
               </div>
             </FadeIn>
          </div>

          {/* Gallery Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-24 h-auto md:h-[600px]">
             {/* Main Image */}
             <div className="md:col-span-8 h-[400px] md:h-full relative overflow-hidden group rounded-sm border border-white/5">
                <FadeIn className="h-full w-full">
                  <img 
                    src={BOAT_IMAGES.interior} 
                    alt="Ventura Interior" 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                  <div className="absolute bottom-6 left-6 bg-black/60 backdrop-blur px-4 py-2">
                    <p className="text-white text-xs uppercase tracking-widest">Interior Espaçoso & Teca</p>
                  </div>
                </FadeIn>
             </div>
             
             {/* Side Images */}
             <div className="md:col-span-4 flex flex-col gap-6 h-full">
                <div className="h-1/2 relative overflow-hidden group rounded-sm border border-white/5">
                   <FadeIn delay={100} className="h-full w-full">
                      <img 
                        src={BOAT_IMAGES.dashboard} 
                        alt="Painel de Controle" 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                      />
                   </FadeIn>
                </div>
                <div className="h-1/2 relative overflow-hidden group rounded-sm border border-white/5">
                   <FadeIn delay={200} className="h-full w-full">
                      <img 
                        src={BOAT_IMAGES.engine} 
                        alt="Detalhe Motor" 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                      />
                   </FadeIn>
                </div>
             </div>
          </div>

          {/* Specs Grid */}
          <div className="mb-24">
            <FadeIn>
              <h3 className="font-serif text-3xl text-white mb-12 text-center">Detalhes Exclusivos</h3>
            </FadeIn>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {SPECS.map((spec, idx) => (
                <FadeIn key={idx} delay={idx * 50}>
                  <div className="bg-white/5 border border-white/5 hover:border-luxury-gold/50 p-6 rounded-sm flex flex-col items-center text-center gap-4 transition-all duration-300 hover:bg-white/10 group h-full justify-center">
                    <div className="text-luxury-gold group-hover:scale-110 transition-transform duration-300">
                      {spec.icon}
                    </div>
                    <span className="text-sm uppercase tracking-wider text-gray-300 font-light leading-relaxed">
                      {spec.label}
                    </span>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* CTA Block */}
          <FadeIn>
            <div className="bg-luxury-charcoal border border-white/10 p-12 md:p-20 rounded-sm text-center relative overflow-hidden mb-20">
               <div className="absolute top-0 right-0 w-64 h-64 bg-luxury-gold/5 blur-[100px] rounded-full pointer-events-none" />
               <div className="absolute bottom-0 left-0 w-64 h-64 bg-luxury-navy/20 blur-[100px] rounded-full pointer-events-none" />
               
               <h3 className="font-serif text-3xl md:text-5xl text-white mb-8 relative z-10">
                 Interessado nesta exclusividade?
               </h3>
               
               <p className="text-gray-400 mb-10 max-w-xl mx-auto relative z-10 leading-relaxed">
                 Aventura imediata. Documentação em dia. Visite hoje.
               </p>
               
               <Button 
                 to="/contact" 
                 icon={<MessageSquare size={18} />}
               >
                 Agendar Visita
               </Button>
            </div>
          </FadeIn>

        </div>
      </section>

      {/* Direct Consultant Contact */}
      <ConsultantBar title="Negocie diretamente com quem entende" />

    </div>
  );
};