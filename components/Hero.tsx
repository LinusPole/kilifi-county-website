
import React from 'react';

interface HeroProps {
  label: string;
  title: string;
  description?: string;
  backgroundImage?: string;
  children?: React.ReactNode;
  height?: string;
}

const Hero: React.FC<HeroProps> = ({ label, title, description, backgroundImage, children, height = "h-[650px]" }) => {
  return (
    <section className={`relative ${height} overflow-visible flex items-center`}>
      {backgroundImage && (
        <div className="absolute inset-0 z-0">
          <img 
            src={backgroundImage} 
            alt={title} 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
      )}
      
      <div className={`relative z-10 max-w-7xl mx-auto w-full px-6 ${!backgroundImage ? 'pt-24 pb-12' : ''}`}>
        <div className="max-w-4xl">
          <span className={`${backgroundImage ? 'text-gray-300' : 'text-teal-600'} text-[10px] font-bold uppercase tracking-[0.4em] mb-6 block`}>
            {label}
          </span>
          <h1 className={`text-5xl md:text-7xl lg:text-[100px] font-medium ${backgroundImage ? 'text-white' : 'text-[#2d2e2e]'} leading-[0.95] tracking-tight mb-10 uppercase`}>
            {title}
          </h1>
          {description && (
            <p className={`${backgroundImage ? 'text-gray-200' : 'text-[#6b7280]'} text-lg md:text-xl font-light leading-relaxed max-w-2xl`}>
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
};

export default Hero;
