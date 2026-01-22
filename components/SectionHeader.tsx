
import React from 'react';

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ label, title, description, centered = false, light = false }) => {
  return (
    <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
      <span className={`${light ? 'text-teal-300' : 'text-teal-600'} text-[10px] font-bold uppercase tracking-[0.4em] mb-6 block`}>
        {label}
      </span>
      <h2 className={`text-4xl md:text-5xl lg:text-6xl font-medium ${light ? 'text-white' : 'text-gray-900'} leading-[1.1] tracking-tight mb-8 ${centered ? 'mx-auto' : ''} max-w-4xl`}>
        {title}
      </h2>
      {description && (
        <p className={`${light ? 'text-teal-50/70' : 'text-gray-500'} text-base md:text-lg leading-relaxed font-light ${centered ? 'mx-auto' : ''} max-w-2xl`}>
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
