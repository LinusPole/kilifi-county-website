import React, { useState } from 'react';

const FAQ_DATA = [
  {
    category: "INVESTMENT & BUSINESS",
    items: [
      { 
        q: "What are the priority sectors for investment in Kilifi?", 
        a: "Our strategic priority sectors include Tourism & Hospitality, the Blue Economy (including aquaculture and maritime services), Agriculture & Agro-processing, and Mining (Titanium, Salt, Cement production)." 
      },
      { 
        q: "How long does it take to register a business in Kilifi?", 
        a: "Registration through the national e-Citizen portal usually takes 3-7 working days. Once registered nationally, obtaining local county business permits through our 'One-Stop' center takes approximately 48 hours." 
      },
      { 
        q: "Are there any tax incentives for new investors?", 
        a: "Yes. Investors in specific zones or sectors may qualify for VAT exemptions on capital goods, duty waivers on imported raw materials, and special capital allowance deductions. Contact our investment desk for a personalized incentive guide." 
      }
    ]
  },
  {
    category: "GOVERNANCE & COMPLIANCE",
    items: [
      { 
        q: "How can I contact Kilifi's City Hall or the Governor's office?", 
        a: "You can reach us via our official contact form on the website, email at info@kilificonnect.go.ke, or visit the County Headquarters in Kilifi town during business hours (8 AM - 5 PM)." 
      },
      { 
        q: "How do I participate in public participation forums?", 
        a: "Public participation is mandatory for all major county projects. We announce forum dates on this website's 'Events' page, in local dailies, and via our social media channels." 
      },
      { 
        q: "How do I report a service delivery issue?", 
        a: "We have a digital grievance mechanism. You can use the 'Report an Issue' feature in our Services portal or call our 24/7 hotline at +254 (0) 722 000 000." 
      }
    ]
  },
  {
    category: "LIVING & TOURISM",
    items: [
      { 
        q: "Where can I find information on upcoming cultural events?", 
        a: "Visit our dedicated 'Events' page for a full calendar of festivals, trade fairs, and community celebrations across the county." 
      },
      { 
        q: "Is Kilifi safe for international visitors?", 
        a: "Kilifi is widely regarded as one of the safest and most welcoming regions in Kenya. Our Public Safety department works closely with the Tourist Police Unit to ensure all visitors have a secure and enjoyable stay." 
      },
      { 
        q: "What public transport options are available?", 
        a: "Riverview and the wider Kilifi region are served by a network of Matatus (public minibuses), Tuk-tuks for short urban distances, and Bolt/Uber services in major towns like Malindi and Kilifi." 
      }
    ]
  }
];

// Added FAQProps to fix onNavigate type error
interface FAQProps {
  onNavigate: (page: any) => void;
}

const FAQ: React.FC<FAQProps> = ({ onNavigate }) => {
  const [openIndex, setOpenIndex] = useState<string | null>("0-0");

  const toggleItem = (idx: string) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-8 block">Resource Center</span>
          <h1 className="text-6xl md:text-[100px] font-medium text-[#2d2e2e] leading-[0.95] tracking-tight mb-20 max-w-5xl uppercase">
            CLEAR ANSWERS, <span className="text-gray-400">SEAMLESS <br /> GROWTH.</span>
          </h1>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-6 pb-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          {/* Left Side: Subtext */}
          <div className="lg:col-span-4">
            <div className="sticky top-40">
                <h2 className="text-3xl font-medium text-[#1f2937] mb-8 leading-tight">Everything you need to know about investing and living in Kilifi.</h2>
                <p className="text-[#6b7280] text-sm leading-relaxed font-light mb-10">
                    If you can't find the answer you're looking for, our support team is available via chat or phone to assist you with specific inquiries.
                </p>
                <div className="p-8 bg-gray-50 border border-gray-100 rounded-sm">
                    <p className="text-[10px] font-bold text-teal-600 uppercase tracking-widest mb-4">Need help now?</p>
                    <p className="text-sm font-medium text-gray-900 mb-6">Our dedicated support desk is ready to help you navigate the Kilifi ecosystem.</p>
                    <button 
                        onClick={() => onNavigate('contact')}
                        className="text-sm font-bold text-teal-800 underline underline-offset-8"
                    >
                        Talk to an Agent
                    </button>
                </div>
            </div>
          </div>

          {/* Right Side: Accordions */}
          <div className="lg:col-span-8">
            {FAQ_DATA.map((cat, catIdx) => (
              <div key={catIdx} className="mb-20 last:mb-0">
                <div className="flex items-center gap-6 mb-10">
                    <h3 className="text-[10px] font-bold text-teal-600 uppercase tracking-[0.4em] whitespace-nowrap">{cat.category}</h3>
                    <div className="h-[1px] w-full bg-gray-100"></div>
                </div>
                
                <div className="space-y-4">
                    {cat.items.map((item, itemIdx) => {
                        const id = `${catIdx}-${itemIdx}`;
                        const isOpen = openIndex === id;
                        return (
                            <div key={id} className={`border border-gray-100 rounded-sm transition-all duration-300 ${isOpen ? 'bg-gray-50/50 shadow-sm' : 'bg-white hover:bg-gray-50/30'}`}>
                                <button 
                                    onClick={() => toggleItem(id)}
                                    className="w-full text-left p-8 flex justify-between items-center group"
                                >
                                    <span className={`text-lg font-medium tracking-tight transition-colors ${isOpen ? 'text-teal-900' : 'text-gray-900 group-hover:text-teal-700'}`}>{item.q}</span>
                                    <div className={`w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center transition-all duration-500 ${isOpen ? 'rotate-180 bg-teal-600 border-teal-600 text-white' : 'text-gray-400'}`}>
                                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </div>
                                </button>
                                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                    <div className="px-8 pb-8 pt-0">
                                        <p className="text-[#6b7280] text-base leading-relaxed font-light border-t border-gray-100 pt-6">
                                            {item.a}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Still have questions? */}
        <div className="mt-40 bg-[#004242] text-white p-16 md:p-24 rounded-sm relative overflow-hidden flex flex-col items-center text-center">
            <div className="relative z-10 max-w-2xl">
                <span className="text-teal-300 text-[10px] font-bold uppercase tracking-[0.4em] mb-8 block">Connect</span>
                <h2 className="text-4xl md:text-5xl font-medium mb-8">Still have questions?</h2>
                <p className="text-teal-50/60 text-lg font-light mb-12">
                    Our team is committed to providing the clarity you need to move forward with your investment or relocation plans.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                    <button 
                        onClick={() => onNavigate('contact')}
                        className="bg-teal-600 hover:bg-teal-500 text-white px-12 py-4 rounded-sm text-sm font-bold transition shadow-lg"
                    >
                        Send an Inquiry
                    </button>
                    <button 
                        onClick={() => onNavigate('contact')}
                        className="bg-transparent border border-teal-500/50 hover:bg-teal-800 text-white px-12 py-4 rounded-sm text-sm font-bold transition"
                    >
                        Schedule a Consultation
                    </button>
                </div>
            </div>
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-400/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;