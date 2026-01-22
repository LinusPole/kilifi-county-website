
import React from 'react';
import Hero from '../components/Hero';
import SectionHeader from '../components/SectionHeader';

const SERVICES_DATA = [
  {
    title: "PERMITS & LICENSES",
    desc: "Apply for building permits, business licenses, and more through our streamlined online portal.",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "WASTE MANAGEMENT",
    desc: "Learn about trash collection schedules, recycling programs, and how to dispose of hazardous materials properly.",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "PUBLIC SAFETY",
    desc: "Stay informed about policing, fire, and emergency services ensuring a safe community for all residents.",
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2158?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "HEALTH AND HUMAN SERVICES",
    desc: "Public health programs, family services, and community wellness initiatives.",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "HOUSING AND DEVELOPMENT",
    desc: "Resources for housing assistance, urban development, and sustainable growth.",
    image: "https://images.unsplash.com/photo-1448630366623-fbd45a74b85e?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "PARKS AND RECREATION",
    desc: "Beautiful parks, recreational facilities, and community programs that promote health and wellness.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800"
  }
];

interface ServicesProps {
  onSelectService: (title: string) => void;
}

const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <div className="pt-20">
      <Hero 
        label="Services"
        title="WE OFFER DIVERSE SERVICES TO ENHANCE QUALITY OF LIFE."
      />

      {/* Hero Wide Image */}
      <div className="w-full h-[500px] overflow-hidden mb-32">
        <img 
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=2000" 
          alt="Urban landscape" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Grid Section */}
      <section className="max-w-7xl mx-auto px-6 pb-40">
        <SectionHeader 
          label="Get Support"
          title="Kilifi County offers a wide range of services."
        />

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-24">
          {SERVICES_DATA.map((service, idx) => (
            <div key={idx} className="group cursor-pointer" onClick={() => onSelectService(service.title)}>
              <div className="aspect-video bg-gray-100 mb-8 overflow-hidden rounded-sm">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
              </div>
              <h3 className="text-sm font-bold text-[#1f2937] tracking-wider mb-4 uppercase">{service.title}</h3>
              <p className="text-[#6b7280] text-sm leading-relaxed font-light mb-8 line-clamp-3">
                {service.desc}
              </p>
              <button className="text-[11px] font-bold text-[#1f2937] underline underline-offset-8 decoration-gray-300 hover:decoration-teal-600 transition-colors uppercase tracking-widest">
                Learn more
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
