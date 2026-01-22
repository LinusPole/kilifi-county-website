
import React from 'react';

const Governance: React.FC = () => {
  return (
    <div className="pt-20">
      <section className="bg-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-8 block">Public Trust</span>
          <h1 className="text-6xl md:text-[100px] font-medium text-[#2d2e2e] leading-[0.95] tracking-tight mb-20 max-w-5xl uppercase">
            TRANSPARENCY & <span className="text-gray-400">GOOD GOVERNANCE.</span>
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          <div className="space-y-8">
            <h2 className="text-4xl font-medium text-gray-900 leading-tight">Our commitment to accountability is unwavering.</h2>
            <p className="text-[#6b7280] text-lg font-light leading-relaxed">The Kilifi Investment Corporation operates under strict ethical guidelines and regional laws to ensure every investment benefits the citizens of Kilifi County. We believe that open governance is the bedrock of sustainable growth.</p>
          </div>
          <div className="p-12 bg-gray-50 border-l-4 border-teal-600">
            <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-tight">Governance Pillars</h3>
            <ul className="space-y-4 text-sm text-gray-500 font-light">
               <li className="flex gap-3"><span className="text-teal-600 font-bold">01</span> Ethical Investment Frameworks</li>
               <li className="flex gap-3"><span className="text-teal-600 font-bold">02</span> Transparent Public Tendering</li>
               <li className="flex gap-3"><span className="text-teal-600 font-bold">03</span> Community Impact Assessments</li>
               <li className="flex gap-3"><span className="text-teal-600 font-bold">04</span> Zero-Tolerance Anti-Corruption Policy</li>
            </ul>
          </div>
        </div>

        <div className="space-y-12">
           <div className="flex items-center gap-6 mb-12">
              <h3 className="text-[10px] font-bold text-teal-600 uppercase tracking-[0.4em] whitespace-nowrap">Board of Oversight</h3>
              <div className="h-[1px] w-full bg-gray-100"></div>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { name: "Dr. Samuel Mwenda", role: "Chairman of the Board", bio: "Former Director of Economic Planning with 30 years experience in public policy." },
                { name: "Sarah Juma", role: "Head of Ethics & Compliance", bio: "Legal expert specializing in international trade law and regional compliance." },
                { name: "Prof. Alan Turo", role: "Public Representative", bio: "Leading researcher in sustainable urban development and community advocacy." }
              ].map((member, i) => (
                <div key={i} className="space-y-4">
                   <h4 className="text-xl font-bold text-gray-900 tracking-tight uppercase">{member.name}</h4>
                   <p className="text-[10px] font-bold text-teal-600 uppercase tracking-widest">{member.role}</p>
                   <p className="text-sm text-gray-500 font-light leading-relaxed">{member.bio}</p>
                </div>
              ))}
           </div>
        </div>

        <div className="mt-32 pt-16 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-16">
           <div className="space-y-6">
              <h3 className="text-2xl font-medium text-gray-900 uppercase tracking-tight">Public Documents</h3>
              <p className="text-sm text-gray-500 font-light">Access our official annual reports, audit statements, and policy documents.</p>
              <div className="space-y-4">
                 {['Annual Report 2024', 'Strategic Plan 2025-2030', 'Ethical Investment Guide'].map((doc) => (
                    <div key={doc} className="flex justify-between items-center p-6 bg-gray-50 hover:bg-teal-50 transition cursor-pointer group rounded-sm">
                       <span className="text-sm font-bold text-gray-700 group-hover:text-teal-900">{doc}</span>
                       <span className="text-teal-600">📥</span>
                    </div>
                 ))}
              </div>
           </div>
           <div className="bg-teal-900 p-12 text-white rounded-sm flex flex-col justify-center">
              <h3 className="text-2xl font-medium mb-6 uppercase tracking-tight">Whistleblower Hotline</h3>
              <p className="text-teal-100/70 text-sm font-light mb-8">Kilifi Investment Corp provides a secure, anonymous channel for reporting any unethical conduct or corruption.</p>
              <button className="bg-white text-teal-900 px-8 py-3 font-bold text-sm rounded-sm hover:bg-teal-50 transition">Report an Incident</button>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Governance;
