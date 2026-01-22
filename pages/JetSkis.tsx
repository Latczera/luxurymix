import React from 'react';
import { FadeIn } from '../components/FadeIn';
import { Button } from '../components/Button';
import { ConsultantBar } from '../components/ConsultantBar';
import { 
  Calendar, 
  Clock, 
  Users, 
  Anchor, 
  ChevronRight, 
  MessageSquare, 
  Gauge 
} from 'lucide-react';

interface JetSkiModel {
  id: string;
  name: string;
  category: string;
  year: string;
  engine: string;
  hours: string;
  capacity: string;
  price: string;
  description: string;
  features: string[];
  image: string;
  tag?: string;
}

const INVENTORY: JetSkiModel[] = [
  {
    id: '1',
    name: 'Sea-Doo GTI SE 170',
    category: 'Lazer / Touring',
    year: '2021',
    engine: 'Rotax 1630 ACE - 170 hp',
    hours: '250h',
    capacity: '3 lugares',
    price: 'R$ 125.000',
    description: 'Ideal para quem busca diversão, conforto e confiabilidade em passeios náuticos com estilo. Equipado com sistema de áudio premium.',
    features: ['Carreta Revisada', 'Capa de Banco Nova', 'Tração iBR Inteligente'],
    image: 'https://images.unsplash.com/photo-1574621100236-d25a64a169f5?q=80&w=1000&auto=format&fit=crop', // White/Grey tone
    tag: 'Oportunidade'
  },
  {
    id: '2',
    name: 'Sea-Doo GTX 170',
    category: 'Touring / Luxo',
    year: '2021',
    engine: 'Rotax 1630 ACE - 170 hp',
    hours: '190h',
    capacity: '3 lugares',
    price: 'R$ 122.000',
    description: 'Performance equilibrada, conforto absoluto e sofisticação para longos trajetos. Casco ST3 oferece estabilidade superior.',
    features: ['Acompanha Carreta', 'Navegação Estável', 'Casco ST3 Fibra'],
    image: 'https://images.unsplash.com/photo-1589717772671-1d542031102f?q=80&w=1000&auto=format&fit=crop', // Luxury look
    tag: 'Best Seller'
  },
  {
    id: '3',
    name: 'Sea-Doo GTX 170',
    category: 'Touring / Luxo',
    year: '2021',
    engine: 'Rotax 1630 ACE - 170 hp',
    hours: '150h',
    capacity: '3 lugares',
    price: 'R$ 125.000',
    description: 'Design imponente aliado à performance consagrada da linha GTX. Uma máquina feita para quem exige presença na água.',
    features: ['Cor Verde Exclusiva', 'Baixo uso', 'Revisado'],
    image: 'https://images.unsplash.com/photo-1544669387-a222db2a2b7f?q=80&w=1000&auto=format&fit=crop', // Placeholder for green/lifestyle
    tag: 'Exclusivo'
  },
  {
    id: '4',
    name: 'Sea-Doo GTI 130',
    category: 'Lazer Premium',
    year: '2024',
    engine: 'Rotax 130 hp',
    hours: '120h',
    capacity: '3 lugares',
    price: 'R$ 135.000',
    description: 'Modelo mais recente, ideal para quem busca modernidade e excelente custo-benefício. Estado de zero.',
    features: ['Modelo 2024', 'Cor Azul', 'Garantia de Procedência'],
    image: 'https://images.unsplash.com/photo-1629814461622-48245842c262?q=80&w=1000&auto=format&fit=crop', // Placeholder for blue tone
    tag: 'Novo'
  }
];

export const JetSkis: React.FC = () => {
  return (
    <div className="min-h-screen bg-luxury-black text-white selection:bg-luxury-gold selection:text-black">
      
      {/* Compact Hero */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1601056639638-4e897918f6f6?q=80&w=1920&auto=format&fit=crop" 
            alt="Jet Ski Luxury" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/80 via-luxury-black/40 to-luxury-black" />
        </div>
        
        <div className="relative z-10 text-center container mx-auto px-6">
          <FadeIn direction="up">
             <h2 className="text-luxury-gold tracking-[0.3em] uppercase text-xs md:text-sm mb-4 font-bold">
                Santa Cristina Marine Division
             </h2>
             <h1 className="font-serif text-4xl md:text-6xl text-white mb-6">
               Performance & <span className="italic text-gray-400">Liberdade</span>
             </h1>
             <p className="text-gray-400 max-w-xl mx-auto font-light leading-relaxed">
               Uma seleção curada de máquinas de alta performance. 
               Procedência verificada, manutenção impecável e entrega técnica especializada.
             </p>
          </FadeIn>
        </div>
      </section>

      {/* Inventory Grid */}
      <section className="py-20 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {INVENTORY.map((item, index) => (
            <FadeIn key={item.id} delay={index * 100}>
              <div className="group bg-luxury-charcoal border border-white/5 hover:border-luxury-gold/30 rounded-sm overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,0,0,0.5)] flex flex-col h-full">
                
                {/* Image Area */}
                <div className="relative aspect-[16/9] overflow-hidden">
                   <img 
                     src={item.image} 
                     alt={item.name} 
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal via-transparent to-transparent opacity-90" />
                   
                   {item.tag && (
                     <div className="absolute top-4 right-4 bg-luxury-gold/90 text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1 backdrop-blur-sm">
                       {item.tag}
                     </div>
                   )}

                   <div className="absolute bottom-4 left-6">
                     <p className="text-luxury-gold text-xs uppercase tracking-widest mb-1">{item.category}</p>
                     <h3 className="font-serif text-2xl text-white">{item.name}</h3>
                   </div>
                </div>

                {/* Specs Strip */}
                <div className="grid grid-cols-4 border-y border-white/5 bg-black/20 divide-x divide-white/5">
                  <div className="p-4 flex flex-col items-center gap-1 text-center">
                    <Calendar size={14} className="text-gray-500" />
                    <span className="text-xs text-white font-medium">{item.year}</span>
                  </div>
                  <div className="p-4 flex flex-col items-center gap-1 text-center">
                    <Clock size={14} className="text-gray-500" />
                    <span className="text-xs text-white font-medium">{item.hours}</span>
                  </div>
                  <div className="p-4 flex flex-col items-center gap-1 text-center">
                    <Users size={14} className="text-gray-500" />
                    <span className="text-xs text-white font-medium">{item.capacity}</span>
                  </div>
                  <div className="p-4 flex flex-col items-center gap-1 text-center">
                    <Gauge size={14} className="text-gray-500" />
                    <span className="text-xs text-white font-medium whitespace-nowrap overflow-hidden text-ellipsis w-full px-1">{item.engine.split(' - ')[1] || '170 hp'}</span>
                  </div>
                </div>

                {/* Details Body */}
                <div className="p-8 flex-grow flex flex-col">
                   <p className="text-gray-400 text-sm leading-relaxed mb-6 font-light">
                     {item.description}
                   </p>
                   
                   {/* Features List */}
                   <ul className="mb-8 space-y-2">
                     {item.features.map((feature, idx) => (
                       <li key={idx} className="flex items-center gap-2 text-xs text-gray-300 uppercase tracking-wide">
                         <span className="w-1 h-1 bg-luxury-gold rounded-full" />
                         {feature}
                       </li>
                     ))}
                   </ul>

                   {/* Price & Action */}
                   <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between gap-4">
                     <div>
                       <p className="text-[10px] text-gray-500 uppercase tracking-widest">Investimento</p>
                       <p className="font-serif text-2xl text-white">{item.price}</p>
                     </div>
                     <Button 
                       to="/contact" 
                       variant="primary" 
                       className="px-6 py-3 text-[10px]"
                       icon={<MessageSquare size={14} />}
                     >
                       Tenho Interesse
                     </Button>
                   </div>
                </div>

              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-24 bg-gradient-to-b from-luxury-charcoal to-luxury-black border-t border-white/5 relative overflow-hidden">
         {/* Background Decoration */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-luxury-gold/5 blur-[120px] rounded-full pointer-events-none" />

         <div className="container mx-auto px-6 text-center relative z-10">
           <FadeIn>
             <Anchor className="mx-auto text-luxury-gold h-8 w-8 mb-6 opacity-80" />
             <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
               Viva o lazer náutico no mais alto nível.
             </h2>
             <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg font-light">
               Não encontrou o modelo exato? Nossa equipe de concierge náutico localiza a embarcação perfeita para o seu estilo de vida.
             </p>
             <div className="flex justify-center gap-6">
               <Button to="/contact" variant="whatsapp" icon={<MessageSquare size={18} />}>
                 Falar com Especialista
               </Button>
               <Button to="/yachts" variant="secondary" icon={<ChevronRight size={18} />}>
                 Ver Iates e Lanchas
               </Button>
             </div>
           </FadeIn>
         </div>
      </section>

      <ConsultantBar />
    </div>
  );
};