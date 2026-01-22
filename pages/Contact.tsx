
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="pt-20">
      <section className="bg-white pt-24 pb-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-8 block">Inquiries</span>
          <h1 className="text-6xl md:text-[100px] font-medium text-[#2d2e2e] leading-[0.95] tracking-tight mb-20 max-w-5xl uppercase">
            LET'S START THE <span className="text-gray-400">CONVERSATION.</span>
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-5 space-y-16">
            <div>
              <h2 className="text-3xl font-medium text-gray-900 mb-8">Kilifi Investment Headquarters</h2>
              <div className="space-y-8 font-light text-[#6b7280]">
                <div className="flex gap-6 items-start">
                   <div className="w-12 h-12 bg-gray-50 flex items-center justify-center text-teal-600 shrink-0">📍</div>
                   <p>Main Street Office Park, Building 4 <br /> Kilifi Town, Kilifi County, Kenya</p>
                </div>
                <div className="flex gap-6 items-start">
                   <div className="w-12 h-12 bg-gray-50 flex items-center justify-center text-teal-600 shrink-0">✉️</div>
                   <p>Inquiries: info@kilificonnect.go.ke <br /> Press: media@kilificonnect.go.ke</p>
                </div>
                <div className="flex gap-6 items-start">
                   <div className="w-12 h-12 bg-gray-50 flex items-center justify-center text-teal-600 shrink-0">📞</div>
                   <p>Main Switchboard: +254 (0) 722 000 000 <br /> Investor Desk: +254 (0) 733 000 111</p>
                </div>
              </div>
            </div>

            <div className="aspect-video bg-gray-100 rounded-sm overflow-hidden grayscale relative">
                <img src="https://images.unsplash.com/photo-1541888941255-6580406895f7?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Map Placeholder" />
                <div className="absolute inset-0 bg-teal-900/20 flex items-center justify-center">
                   <span className="bg-white px-6 py-2 text-[10px] font-bold tracking-widest uppercase">Open in Google Maps</span>
                </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-gray-50 p-12 md:p-16 rounded-sm">
            <h3 className="text-2xl font-medium text-gray-900 mb-8">Investment & Service Inquiry</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                  <input type="text" className="w-full bg-white border border-gray-100 p-4 rounded-sm focus:outline-none focus:border-teal-600 transition" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                  <input type="email" className="w-full bg-white border border-gray-100 p-4 rounded-sm focus:outline-none focus:border-teal-600 transition" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Inquiry Type</label>
                <select className="w-full bg-white border border-gray-100 p-4 rounded-sm focus:outline-none focus:border-teal-600 transition">
                   <option>General Information</option>
                   <option>Investment Opportunity</option>
                   <option>Business Licensing</option>
                   <option>Infrastructure Partnerships</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Message</label>
                <textarea rows={6} className="w-full bg-white border border-gray-100 p-4 rounded-sm focus:outline-none focus:border-teal-600 transition" placeholder="How can we help you today?"></textarea>
              </div>
              <button className="w-full bg-teal-800 text-white py-4 rounded-sm font-bold hover:bg-teal-900 transition shadow-lg">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
