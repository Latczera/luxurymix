import React, { useState } from 'react';
import { FadeIn } from '../components/FadeIn';
import { Product } from '../types';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';

const MOCK_BOATS: Product[] = [
  {
    id: '1',
    title: 'Azimut Grande 27',
    category: 'Yacht',
    image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?q=80&w=1200&auto=format&fit=crop', 
    description: 'A quintessência do design italiano. Espaços amplos e tecnologia de ponta.',
    specs: { length: '88 pés', capacity: '12 pessoas', year: '2024' }
  },
  {
    id: '2',
    title: 'Ferretti 670',
    category: 'Yacht',
    image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=1200&auto=format&fit=crop',
    description: 'Elegância atemporal com flybridge expandido para o máximo conforto.',
    specs: { length: '67 pés', capacity: '10 pessoas', year: '2023' }
  },
  {
    id: '3',
    title: 'Schaefer 510',
    category: 'Speedboat',
    image: 'https://images.unsplash.com/photo-1559523161-0d473484f07e?q=80&w=1200&auto=format&fit=crop',
    description: 'Esportividade com acabamento de alto luxo. Perfeita para o litoral brasileiro.',
    specs: { length: '51 pés', capacity: '8 pessoas', year: '2024' }
  },
  {
    id: '4',
    title: 'Focker 388',
    category: 'Speedboat',
    image: 'https://images.unsplash.com/photo-1605281317010-fe5ffe79b9b7?q=80&w=1200&auto=format&fit=crop',
    description: 'Design agressivo e navegação estável. O centro das atenções na marina.',
    specs: { length: '38 pés', capacity: '12 pessoas', year: '2024' }
  }
];

export const Yachts: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Yacht' | 'Speedboat'>('All');

  const filteredBoats = filter === 'All' 
    ? MOCK_BOATS 
    : MOCK_BOATS.filter(b => b.category === filter);

  return (
    <div className="min-h-screen bg-luxury-black pt-24 pb-20">
      
      {/* Header */}
      <div className="container mx-auto px-6 mb-20">
        <FadeIn>
          <h1 className="font-serif text-5xl md:text-6xl text-white mb-6">Nossa Frota</h1>
          <div className="flex flex-wrap gap-8 items-center border-b border-white/10 pb-8">
            <button 
              onClick={() => setFilter('All')}
              className={`text-sm uppercase tracking-widest transition-colors ${filter === 'All' ? 'text-luxury-gold' : 'text-gray-500 hover:text-white'}`}
            >
              Todos
            </button>
            <button 
              onClick={() => setFilter('Yacht')}
              className={`text-sm uppercase tracking-widest transition-colors ${filter === 'Yacht' ? 'text-luxury-gold' : 'text-gray-500 hover:text-white'}`}
            >
              Iates
            </button>
            <button 
              onClick={() => setFilter('Speedboat')}
              className={`text-sm uppercase tracking-widest transition-colors ${filter === 'Speedboat' ? 'text-luxury-gold' : 'text-gray-500 hover:text-white'}`}
            >
              Lanchas
            </button>
          </div>
        </FadeIn>
      </div>

      {/* Grid */}
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-24">
          {filteredBoats.map((boat, index) => (
            <FadeIn key={boat.id} delay={index * 100}>
              <div className="group cursor-pointer">
                {/* Image Container */}
                <div className="relative aspect-[16/10] overflow-hidden mb-8 border border-white/5 group-hover:border-luxury-gold/20 transition-colors">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all z-10" />
                  <img 
                    src={boat.image} 
                    alt={boat.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105" 
                  />
                  <div className="absolute top-4 right-4 z-20 bg-luxury-black/80 backdrop-blur text-luxury-gold px-4 py-2 text-xs tracking-widest uppercase border border-white/10">
                    {boat.category === 'Yacht' ? 'Iate' : 'Lancha'}
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-col gap-6">
                  <div>
                    <h3 className="font-serif text-3xl text-white mb-3 group-hover:text-luxury-gold transition-colors">{boat.title}</h3>
                    <p className="text-gray-400 font-light mb-4 max-w-sm leading-relaxed">{boat.description}</p>
                    <div className="flex gap-6 text-xs text-gray-500 tracking-wider uppercase border-t border-white/10 pt-4">
                      <span>{boat.specs.length}</span>
                      <span className="w-1 h-1 rounded-full bg-luxury-gold self-center" />
                      <span>{boat.specs.year}</span>
                      <span className="w-1 h-1 rounded-full bg-luxury-gold self-center" />
                      <span>{boat.specs.capacity}</span>
                    </div>
                  </div>
                  
                  <div>
                    <Button to="/contact" variant="secondary" icon={<ArrowRight size={16} />}>
                      Detalhes
                    </Button>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
};