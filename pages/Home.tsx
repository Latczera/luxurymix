import React from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, Waves, Star, Anchor } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { Button } from '../components/Button';

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-luxury-black">
      
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?q=80&w=1920&auto=format&fit=crop" 
            alt="Superyacht Luxury Ocean" 
            className="w-full h-full object-cover animate-slow-zoom opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/40 via-luxury-black/20 to-luxury-black/90" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 text-center">
          <FadeIn direction="up" delay={200}>
            <h2 className="text-luxury-gold tracking-[0.3em] uppercase text-sm md:text-base mb-6 font-semibold">
              Santa Cristina Luxury Group
            </h2>
          </FadeIn>
          
          <FadeIn direction="up" delay={400}>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-tight">
              Luxo que se move.<br />
              <span className="italic font-light opacity-90">Experiências que ficam.</span>
            </h1>
          </FadeIn>

          <FadeIn direction="up" delay={600}>
            <div className="flex flex-col md:flex-row gap-6 justify-center mt-12">
              <Button to="/yachts" variant="secondary" icon={<Anchor size={16} />}>
                Explorar Iates
              </Button>
              
              <Button to="/contact" variant="primary" icon={<Star size={16} />}>
                Atendimento Exclusivo
              </Button>
            </div>
          </FadeIn>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
           <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-luxury-gold to-transparent opacity-50" />
        </div>
      </section>

      {/* Philosophy / About Snippet */}
      <section className="py-32 container mx-auto px-6 relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-luxury-navy/5 -z-10 blur-3xl" />
        
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <FadeIn direction="right">
            <h3 className="font-serif text-4xl md:text-5xl text-white mb-8 leading-tight">
              Não vendemos barcos.<br />
              Entregamos <span className="text-luxury-gold italic">liberdade</span>.
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-8 font-light">
              Cada embarcação do catálogo Santa Cristina é selecionada por critérios rigorosos de design, performance e conforto. Oferecemos uma curadoria única para quem exige o extraordinário.
            </p>
            <div className="flex gap-8 text-luxury-gold">
               <div className="flex flex-col items-center">
                 <Star className="mb-2" />
                 <span className="text-xs uppercase tracking-widest text-gray-500">Curadoria Premium</span>
               </div>
               <div className="flex flex-col items-center">
                 <Waves className="mb-2" />
                 <span className="text-xs uppercase tracking-widest text-gray-500">Test Drive no Mar</span>
               </div>
            </div>
          </FadeIn>
          
          <FadeIn direction="left" delay={200} className="relative">
            <div className="aspect-[3/4] overflow-hidden rounded-sm relative">
              <img src="https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?q=80&w=800&auto=format&fit=crop" alt="Yacht Bow Lifestyle" className="object-cover w-full h-full hover:scale-105 transition-transform duration-1000" />
              <div className="absolute bottom-8 left-8 bg-luxury-black/80 backdrop-blur p-6 border-l-2 border-luxury-gold max-w-xs">
                <p className="font-serif italic text-white text-lg">"O mar é o único lugar onde o luxo se encontra com a alma."</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-24 bg-luxury-charcoal">
        <div className="container mx-auto px-6">
           <div className="flex justify-between items-end mb-16 border-b border-white/10 pb-6">
             <h3 className="font-serif text-3xl md:text-4xl text-white">Nossa Coleção</h3>
             <NavLink to="/yachts" className="text-luxury-gold flex items-center gap-2 text-sm uppercase tracking-widest hover:text-white transition-colors">
               Ver Tudo <ArrowRight size={16} />
             </NavLink>
           </div>

           <div className="grid md:grid-cols-3 gap-8">
              <CategoryCard 
                title="Iates" 
                subtitle="Imponência e Conforto"
                image="https://images.unsplash.com/photo-1621213327318-c2d4cb057393?q=80&w=800&auto=format&fit=crop"
                link="/yachts"
                delay={0}
              />
              <CategoryCard 
                title="Lanchas" 
                subtitle="Velocidade e Estilo"
                image="https://images.unsplash.com/photo-1559523161-0d473484f07e?q=80&w=800&auto=format&fit=crop"
                link="/yachts"
                delay={200}
              />
              <CategoryCard 
                title="Jet Skis" 
                subtitle="Adrenalina Pura"
                image="https://images.unsplash.com/photo-1589717772671-1d542031102f?q=80&w=800&auto=format&fit=crop"
                link="/jetskis"
                delay={400}
              />
           </div>
        </div>
      </section>
    </div>
  );
};

const CategoryCard: React.FC<{title: string, subtitle: string, image: string, link: string, delay: number}> = ({ title, subtitle, image, link, delay }) => {
  return (
    <FadeIn delay={delay}>
      <NavLink to={link} className="group block relative h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors z-10" />
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
        <div className="absolute bottom-0 left-0 w-full p-8 z-20 bg-gradient-to-t from-black/90 to-transparent">
          <p className="text-luxury-gold text-xs uppercase tracking-widest mb-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">{subtitle}</p>
          <h4 className="font-serif text-3xl text-white">{title}</h4>
        </div>
      </NavLink>
    </FadeIn>
  )
}