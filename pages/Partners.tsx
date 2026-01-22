import React from 'react';

const PARTNER_CATEGORIES = [
  {
    title: "STRATEGIC GOVERNMENT PARTNERS",
    partners: [
      { name: "Kilifi County Government", role: "Primary Stakeholder", logo: "🏛️" },
      { name: "Kenya Investment Authority", role: "National Regulator", logo: "🇰🇪" },
      { name: "Export Processing Zones Authority", role: "Industrial Partner", logo: "🏗️" },
      { name: "Tourism Regulatory Authority", role: "Hospitality Partner", logo: "🌴" }
    ]
  },
  {
    title: "PRIVATE SECTOR & INVESTORS",
    partners: [
      { name: "Equity Bank Kenya", role: "Financial Partner", logo: "🏦" },
      { name: "Mombasa Cement", role: "Industrial Partner", logo: "🧱" },
      { name: "Kilifi Cashews Ltd", role: "Agro-processing Partner", logo: "🥥" },
      { name: "KCB Group", role: "Banking & Credit", logo: "💳" }
    ]
  },
  {
    title: "INTERNATIONAL ORGANIZATIONS",
    partners: [
      { name: "World Bank Group", role: "Infrastructure Funding", logo: "🌐" },
      { name: "UN-Habitat", role: "Urban Planning Partner", logo: "🏙️" },
      { name: "USAID", role: "Community Development", logo: "🤝" },
      { name: "European Union", role: "Blue Economy Grants", logo: "🇪🇺" }
    ]
  }
];

// Added PartnersProps to fix onNavigate type error
interface PartnersProps {
  onNavigate: (page: any) => void;
}

const Partners: React.FC<PartnersProps> = ({ onNavigate }) => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-8 block">Collaborations</span>
          <h1 className="text-6xl md:text-[100px] font-medium text-[#2d2e2e] leading-[0.95] tracking-tight mb-20 max-w-5xl uppercase">
            OUR PARTNERS IN <span className="text-gray-400">PROGRESS <br /> & INNOVATION.</span>
          </h1>
        </div>
      </section>

      {/* Intro Description */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <h2 className="text-4xl font-medium text-[#2d2e2e] leading-tight">
                Transformation is a shared journey. We work with the best to build the future of Kilifi.
            </h2>
            <p className="text-[#6b7280] text-lg leading-relaxed font-light pt-4">
                Kilifi Investment Corporation believes that strategic partnerships are the cornerstone of sustainable development. By aligning with local government, private enterprises, and international bodies, we create a robust ecosystem that drives investment and empowers our community.
            </p>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-40">
        {PARTNER_CATEGORIES.map((category, catIdx) => (
          <div key={catIdx} className="mb-24 last:mb-0">
            <div className="flex items-center gap-6 mb-12">
              <h3 className="text-[10px] font-bold text-teal-600 uppercase tracking-[0.4em] whitespace-nowrap">{category.title}</h3>
              <div className="h-[1px] w-full bg-gray-100"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {category.partners.map((partner, idx) => (
                <div key={idx} className="group p-10 bg-gray-50/50 border border-transparent hover:border-gray-100 hover:bg-white hover:shadow-xl rounded-sm transition-all duration-500 flex flex-col items-center text-center">
                  <div className="text-5xl mb-6 grayscale group-hover:grayscale-0 transition-all transform group-hover:scale-110">
                    {partner.logo}
                  </div>
                  <h4 className="text-base font-bold text-[#1f2937] mb-2">{partner.name}</h4>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{partner.role}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Partnership CTA */}
        <div className="mt-40 bg-teal-900 text-white p-16 md:p-24 rounded-sm relative overflow-hidden text-center">
            <div className="relative z-10 max-w-3xl mx-auto">
                <span className="text-teal-300 text-[10px] font-bold uppercase tracking-[0.4em] mb-8 block">Network</span>
                <h2 className="text-4xl md:text-5xl font-medium mb-8">Join our ecosystem of impact.</h2>
                <p className="text-teal-100/70 text-lg font-light mb-12">
                    Are you an organization looking to drive meaningful investment and development in the region? Let's explore how we can work together to unlock the potential of Kilifi County.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    <button className="bg-teal-600 hover:bg-teal-500 text-white px-12 py-4 rounded-sm text-sm font-bold transition shadow-lg">
                        Become a Partner
                    </button>
                    <button 
                        onClick={() => onNavigate('contact')}
                        className="bg-transparent border border-teal-500/50 hover:bg-teal-800 text-white px-12 py-4 rounded-sm text-sm font-bold transition"
                    >
                        Partner Resource Hub
                    </button>
                </div>
            </div>
            {/* Decorative backgrounds */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-400/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
        </div>
      </section>
    </div>
  );
};

export default Partners;