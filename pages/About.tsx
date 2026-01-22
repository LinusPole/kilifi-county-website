
import React, { useState } from 'react';

const FAQ_ITEMS = [
  { question: "How can I contact Kilifi's County Headquarters?", answer: "You can reach us via our official contact form, email at info@kilificonnect.go.ke, or by visiting our offices in Kilifi Town." },
  { question: "Where can I find information on upcoming county events?", answer: "All upcoming events are listed on our dedicated Events page, updated weekly with new opportunities and celebrations." },
  { question: "How can I participate in County Assembly meetings?", answer: "County Assembly meetings are open to the public. You can attend in person or view the live stream on our official channels." },
  { question: "How do I apply for permits or licenses?", answer: "Permits and licenses can be applied for through our online Services portal or at the County Headquarters offices." }
];

const LEADERSHIP = [
  { name: "Hon. Gideon Mung'aro", role: "GOVERNOR'S OFFICE", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600" },
  { name: "Michael Turner", role: "PUBLIC SAFETY", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600" },
  { name: "Mark Dawson", role: "PUBLIC WORKS", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=600" },
  { name: "Thomas Whitaker", role: "TRANSPORTATION", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600" },
  { name: "Lisa Hernandez", role: "PARKS AND RECREATION", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600" },
  { name: "Rachel Bennett", role: "ECONOMIC DEVELOPMENT", image: "https://images.unsplash.com/photo-1598550874175-4d0fe4a2c90d?auto=format&fit=crop&q=80&w=600" }
];

const NEWS = [
  { date: "FEBRUARY 24, 2025", title: "KILIFI COASTLINE UPGRADE PROJECT LAUNCHED", desc: "Kilifi's beachfront just got a splash of development with a new project celebrating the county's rich history and tourism potential.", image: "https://images.unsplash.com/photo-1525909002-1b05e0c869d8?auto=format&fit=crop&q=80&w=600" },
  { date: "FEBRUARY 24, 2025", title: "GOVERNOR GIDEON MUNG'ARO ANNOUNCES COMMUNITY EMPOWERMENT FUND", desc: "Governor Mung'aro unveiled a new grant program designed to support local entrepreneurs and community projects.", image: "https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&q=80&w=600" },
  { date: "FEBRUARY 24, 2025", title: "KILIFI LAUNCHES SUSTAINABLE BLUE ECONOMY PROGRAM", desc: "The Department of Economic Development has introduced a new county-wide initiative aimed at boosting aquaculture.", image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=600" }
];

// Added AboutProps to fix onNavigate type error
interface AboutProps {
  onNavigate: (page: any) => void;
}

const About: React.FC<AboutProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-8 block">About Kilifi County</span>
          <h1 className="text-6xl md:text-[100px] font-medium text-[#2d2e2e] leading-[0.95] tracking-tight mb-20 max-w-5xl uppercase">
            A COUNTY OF <span className="font-bold">INNOVATION, COMMUNITY, AND GROWTH.</span>
          </h1>
        </div>
      </section>

      {/* Main Wide Hero Image */}
      <div className="w-full h-[600px] overflow-hidden mb-32">
        <img 
          src="https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&q=80&w=2000" 
          alt="People in Kilifi" 
          className="w-full h-full object-cover grayscale-[0.1]"
        />
      </div>

      {/* Intro Description and Image Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          <h2 className="text-6xl font-medium text-[#2d2e2e] leading-[1.05] max-w-xl">
            Kilifi is a thriving county with a strong community spirit.
          </h2>
          <p className="text-[#6b7280] text-lg leading-relaxed font-light pt-4">
            With a rich history and a forward-thinking vision, Kilifi offers a high quality of life for residents, businesses, and visitors alike. Our county is built on foundations of resilience and coastal heritage.
          </p>
        </div>

        {/* Custom Image Grid to match screenshot */}
        <div className="grid grid-cols-12 gap-6 h-[1000px]">
          {/* Row 1 */}
          <div className="col-span-8 h-full">
            <img src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1200" className="w-full h-[45%] object-cover rounded-sm mb-6" alt="Kilifi Market" />
            <img src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=1200" className="w-full h-[52%] object-cover rounded-sm" alt="Coastal Skyline" />
          </div>
          <div className="col-span-4 h-full flex flex-col gap-6">
            <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800" className="w-full h-[40%] object-cover rounded-sm" alt="Shopping Hub" />
            <img src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=800" className="w-full h-[30%] object-cover rounded-sm" alt="Watamu Marine Park" />
            <img src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=800" className="w-full h-[26%] object-cover rounded-sm" alt="Kilifi Bridge" />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-6 block">FAQ</span>
              <h2 className="text-6xl font-medium text-[#2d2e2e] leading-tight mb-8">
                Find quick answers to common questions.
              </h2>
              <p className="text-[#6b7280] text-sm leading-relaxed font-light mb-12 max-w-md">
                Get answers to frequently asked questions about Kilifi's services and community resources. Whether you need to contact the Governor's office, find information about events, or learn how to report an issue, we've got you covered.
              </p>
              <button 
                onClick={() => onNavigate('faq')}
                className="bg-[#003d3d] text-white px-10 py-4 rounded-sm text-sm font-bold hover:bg-teal-900 transition shadow-md"
              >
                Find more answers
              </button>
            </div>

            <div className="space-y-0">
              {FAQ_ITEMS.map((faq, i) => (
                <div key={i} className="border-b border-gray-100 last:border-0">
                  <button 
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full py-8 flex justify-between items-center text-left group"
                  >
                    <span className="text-base font-medium text-[#1f2937] group-hover:text-teal-600 transition-colors">{faq.question}</span>
                    <span className={`text-xl transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}>▼</span>
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-40 pb-8' : 'max-h-0'}`}>
                    <p className="text-[#6b7280] text-sm leading-relaxed font-light">{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Economy Section */}
      <section className="py-40 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <div>
                <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-6 block">About Economy</span>
                <h2 className="text-6xl font-medium text-[#2d2e2e] leading-tight mb-8">
                  A thriving economy and business hub
                </h2>
                <p className="text-[#6b7280] text-sm leading-relaxed font-light max-w-lg">
                  Kilifi is home to a diverse and growing economy, with industries ranging from agriculture and tourism to technology and blue energy. The county actively supports entrepreneurship and innovation, making it an ideal place for investors to establish and expand.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="bg-white p-12 rounded-sm shadow-sm">
                  <span className="text-5xl font-medium text-[#1f2937] block mb-2">100+</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">annual community events</span>
                </div>
                <div className="bg-white p-12 rounded-sm shadow-sm">
                  <span className="text-5xl font-medium text-[#1f2937] block mb-2">4,779</span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">square miles</span>
                </div>
              </div>
            </div>

            <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-2xl translate-x-12">
              <img 
                src="https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&q=80&w=1200" 
                alt="Investment Hub" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-6 block">Leadership</span>
            <h2 className="text-6xl font-medium text-[#2d2e2e] leading-tight mb-8">
              Meet your local <br /> government
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 mb-20">
            {LEADERSHIP.map((person, i) => (
              <div key={i} className="group border border-gray-100 rounded-sm overflow-hidden hover:shadow-lg transition-shadow bg-white">
                <div className="aspect-[4/5] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                  <img src={person.image} alt={person.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
                <div className="p-10">
                  <h3 className="text-2xl font-medium text-[#1f2937] mb-2">{person.name}</h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">{person.role}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <button 
              onClick={() => onNavigate('team')}
              className="bg-[#003d3d] text-white px-10 py-4 rounded-sm text-sm font-bold hover:bg-teal-900 transition shadow-md"
            >
              Meet our professionals
            </button>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-40 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-24">
            <div className="max-w-2xl">
              <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-6 block">News</span>
              <h2 className="text-6xl font-medium text-[#2d2e2e] leading-tight mb-8">
                Stay informed with the latest news <br /> and updates from Kilifi.
              </h2>
              <p className="text-[#6b7280] text-sm leading-relaxed font-light">
                From important county announcements to community stories and project highlights, our news section keeps you connected with what's happening in your county.
              </p>
            </div>
            <div className="flex gap-4">
               <button className="w-12 h-12 border border-gray-200 rounded-full flex items-center justify-center hover:bg-white hover:border-teal-600 transition-colors">←</button>
               <button className="w-12 h-12 border border-gray-200 rounded-full flex items-center justify-center hover:bg-white hover:border-teal-600 transition-colors">→</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {NEWS.map((item, i) => (
              <div key={i} className="group cursor-pointer bg-white rounded-sm overflow-hidden hover:shadow-xl transition-all duration-500">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-10 space-y-4">
                  <span className="text-[10px] font-bold text-teal-600 uppercase tracking-widest">{item.date}</span>
                  <h3 className="text-lg font-bold text-[#1f2937] leading-snug uppercase group-hover:text-teal-600 transition-colors">{item.title}</h3>
                  <p className="text-sm text-[#6b7280] leading-relaxed font-light line-clamp-3">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
