
import React from 'react';

interface CTABannerProps {
  label: string;
  title: string;
  description: string;
  buttonText: string;
  onClick: () => void;
  variant?: 'teal' | 'dark';
}

const CTABanner: React.FC<CTABannerProps> = ({ label, title, description, buttonText, onClick, variant = 'teal' }) => {
  const bgClass = variant === 'teal' ? 'bg-[#004242]' : 'bg-gray-900';
  const labelClass = variant === 'teal' ? 'text-teal-300' : 'text-teal-600';
  
  return (
    <div className={`${bgClass} text-white p-16 md:p-24 rounded-sm relative overflow-hidden text-center`}>
      <div className="relative z-10 max-w-3xl mx-auto">
        <span className={`${labelClass} text-[10px] font-bold uppercase tracking-[0.4em] mb-8 block`}>{label}</span>
        <h2 className="text-4xl md:text-5xl font-medium mb-8 leading-tight">{title}</h2>
        <p className="text-teal-50/60 text-lg font-light mb-12">{description}</p>
        <button 
          onClick={onClick}
          className="bg-teal-600 hover:bg-teal-500 text-white px-12 py-4 rounded-sm text-sm font-bold transition shadow-lg"
        >
          {buttonText}
        </button>
      </div>
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-400/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
    </div>
  );
};

export default CTABanner;
