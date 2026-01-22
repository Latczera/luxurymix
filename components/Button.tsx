import React from 'react';
import { NavLink } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'whatsapp';
  className?: string;
  isLoading?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  to, 
  href, 
  onClick, 
  variant = 'primary', 
  className = '',
  isLoading = false,
  icon
}) => {
  // Base Styles - "Desenhado sob medida"
  const baseStyles = "relative group inline-flex items-center justify-center gap-3 overflow-hidden transition-all duration-500 ease-out active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  
  // Size & Shape - "Proporção horizontal elegante"
  const sizeStyles = "px-8 py-4 md:px-10 md:py-5 min-w-[200px]";
  
  // Typography - "Tipografia elegante e espaçada"
  const textStyles = "uppercase tracking-[0.2em] text-xs font-bold z-10 font-sans";

  // Variants
  const variants = {
    primary: `
      bg-luxury-black border border-luxury-gold/30 text-white 
      hover:border-luxury-gold hover:text-luxury-gold hover:shadow-[0_0_20px_rgba(212,175,55,0.15)]
    `,
    secondary: `
      bg-transparent border border-white/20 text-white 
      hover:border-white hover:bg-white/5
    `,
    whatsapp: `
      bg-luxury-charcoal border border-white/10 text-white
      hover:border-green-500/50 hover:text-green-400 hover:shadow-[0_0_20px_rgba(74,222,128,0.1)]
    `
  };

  // The "Shine" Effect Element
  const Shine = () => (
    <div className="absolute inset-0 -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/10 to-transparent z-0 pointer-events-none" />
  );

  const content = (
    <>
      <Shine />
      {isLoading && <Loader2 className="animate-spin h-4 w-4 absolute left-4 text-luxury-gold" />}
      {icon && <span className={`transition-transform duration-500 group-hover:scale-110 ${variant === 'whatsapp' ? 'group-hover:text-green-400' : 'group-hover:text-luxury-gold'}`}>{icon}</span>}
      <span className={textStyles}>{children}</span>
    </>
  );

  const combinedClasses = `${baseStyles} ${sizeStyles} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <NavLink to={to} className={combinedClasses}>
        {content}
      </NavLink>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={combinedClasses}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} disabled={isLoading} className={combinedClasses}>
      {content}
    </button>
  );
};