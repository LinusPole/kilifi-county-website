
import React from 'react';

interface ServiceDetailProps {
  onBack: () => void;
}

const ServiceDetail: React.FC<ServiceDetailProps> = ({ onBack }) => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[650px] overflow-visible">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=2000" 
            alt="Permits & Licenses Background" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto h-full px-6 flex flex-col justify-center">
          <div className="max-w-3xl">
            <span className="text-gray-300 text-[10px] font-bold uppercase tracking-[0.4em] mb-6 block">Service</span>
            <h1 className="text-6xl md:text-[100px] font-medium text-white leading-[0.95] tracking-tight mb-8 uppercase">
              Permits & <br /> Licenses
            </h1>
            <p className="text-gray-200 text-lg font-light leading-relaxed max-w-xl">
              Apply for building permits, business licenses, and more through our streamlined online portal.
            </p>
          </div>
        </div>

        {/* Floating Contact Card - Matching Screenshot */}
        <div className="absolute right-6 lg:right-40 bottom-[-100px] z-20 w-full max-w-[440px] hidden md:block">
          <div className="bg-white p-12 shadow-2xl rounded-sm">
             <div className="flex items-start gap-6 mb-10">
                <div className="w-12 h-12 border border-gray-100 flex items-center justify-center text-teal-800 text-2xl shrink-0">
                   📄
                </div>
                <div>
                  <h3 className="text-xl font-medium text-gray-900 mb-1">Have Additional Questions?</h3>
                  <div className="h-0.5 w-12 bg-gray-100"></div>
                </div>
             </div>

             <div className="space-y-6 text-sm text-gray-500 font-light">
                <div className="flex items-center gap-5">
                   <span className="text-teal-600">📍</span>
                   <span>3rd Avenue, 83 Manhattan, London, UK</span>
                </div>
                <div className="flex items-center gap-5">
                   <span className="text-teal-600">📞</span>
                   <span>+12124258617</span>
                </div>
                <div className="flex items-center gap-5">
                   <span className="text-teal-600">✉️</span>
                   <span>information@office.com</span>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Main Content: Key Services Offered */}
      <section className="max-w-7xl mx-auto px-6 py-40 md:mt-20">
        <div className="mb-24">
          <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-6 block">Key Services Offered</span>
          <h2 className="text-5xl md:text-6xl font-medium text-gray-900 leading-tight max-w-3xl">
            Ensuring compliance & supporting local businesses
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left: Section Image */}
          <div className="lg:col-span-6">
             <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-lg">
                <img 
                   src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200" 
                   alt="Reviewing Permits" 
                   className="w-full h-full object-cover grayscale-[0.2]"
                />
             </div>
          </div>

          {/* Right: Detailed List */}
          <div className="lg:col-span-6 space-y-16">
            <div className="space-y-4">
              <h3 className="text-3xl font-medium text-gray-900 tracking-tight">Building & Construction Permits</h3>
              <ul className="space-y-3 text-sm text-gray-500 font-light leading-relaxed">
                 <li className="flex gap-3"><span className="text-teal-600">•</span> Residential & Commercial Building Permits – Required for new construction, renovations, and demolitions.</li>
                 <li className="flex gap-3"><span className="text-teal-600">•</span> Electrical, Plumbing & Mechanical Permits – Ensuring safe and up-to-code installations.</li>
                 <li className="flex gap-3"><span className="text-teal-600">•</span> Zoning & Land Use Approvals – Guidance on property use and zoning requirements.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-3xl font-medium text-gray-900 tracking-tight">Business Licenses & Permits</h3>
              <ul className="space-y-3 text-sm text-gray-500 font-light leading-relaxed">
                 <li className="flex gap-3"><span className="text-teal-600">•</span> General Business Licenses – Required for all businesses operating in Riverview.</li>
                 <li className="flex gap-3"><span className="text-teal-600">•</span> Home-Based Business Permits – Special approvals for businesses run from a residence.</li>
                 <li className="flex gap-3"><span className="text-teal-600">•</span> Health & Safety Inspections – Compliance for restaurants, salons, and other regulated businesses.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-3xl font-medium text-gray-900 tracking-tight">Event & Special Use Permits</h3>
              <ul className="space-y-3 text-sm text-gray-500 font-light leading-relaxed">
                 <li className="flex gap-3"><span className="text-teal-600">•</span> Public Event Permits – Required for festivals, concerts, and parades.</li>
                 <li className="flex gap-3"><span className="text-teal-600">•</span> Street Closure & Outdoor Sales Permits – For block parties, farmer's markets, and sidewalk sales.</li>
                 <li className="flex gap-3"><span className="text-teal-600">•</span> Film & Photography Permits – For commercial shoots in public spaces.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-3xl font-medium text-gray-900 tracking-tight">Vehicle & Parking Permits</h3>
              <ul className="space-y-3 text-sm text-gray-500 font-light leading-relaxed">
                 <li className="flex gap-3"><span className="text-teal-600">•</span> Residential Parking Permits – Designated zones for local residents.</li>
                 <li className="flex gap-3"><span className="text-teal-600">•</span> Commercial Vehicle Permits – For business use of large trucks and company cars.</li>
                 <li className="flex gap-3"><span className="text-teal-600">•</span> Temporary Parking Permits – Short-term passes for special events or guests.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-3xl font-medium text-gray-900 tracking-tight">Rental & Property Permits</h3>
              <ul className="space-y-3 text-sm text-gray-500 font-light leading-relaxed">
                 <li className="flex gap-3"><span className="text-teal-600">•</span> Landlord & Rental Property Registrations – Ensuring compliance with housing standards.</li>
                 <li className="flex gap-3"><span className="text-teal-600">•</span> Short-Term Rental Permits – Required for Airbnb and other vacation rental properties.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Diverse Services Section - Matching Footer screenshot */}
      <section className="bg-gray-50 py-32 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div className="max-w-2xl">
              <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-6 block uppercase">Services</span>
              <h2 className="text-5xl font-medium text-gray-900 leading-tight">
                Riverview offers diverse services to enhance the quality of life.
              </h2>
            </div>
            <button 
              onClick={onBack}
              className="bg-[#003d3d] text-white px-10 py-3.5 rounded-sm text-sm font-bold hover:bg-teal-900 transition mt-8 md:mt-0 shadow-md"
            >
              All services
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Service 1 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/3] bg-gray-200 mb-8 overflow-hidden rounded-sm">
                <img src="https://images.unsplash.com/photo-1541888941255-6580406895f7?auto=format&fit=crop&q=80&w=800" alt="Public Safety" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Public Safety</h4>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 font-light">
                Stay informed about police, fire, and emergency services ensuring a safe community for all residents.
              </p>
              <button className="text-xs font-bold text-gray-900 underline underline-offset-8 decoration-gray-300 hover:decoration-teal-600 transition-colors uppercase">Learn more</button>
            </div>

            {/* Service 2 */}
            <div className="group cursor-pointer">
              <div className="aspect-[4/3] bg-gray-200 mb-8 overflow-hidden rounded-sm">
                <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800" alt="Health Services" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Health and Human Services</h4>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 font-light">
                Public health programs, family services, and community wellness initiatives for our diverse population.
              </p>
              <button className="text-xs font-bold text-gray-900 underline underline-offset-8 decoration-gray-300 hover:decoration-teal-600 transition-colors uppercase">Learn more</button>
            </div>

            {/* Service 3: Special Featured Card */}
            <div className="relative h-full min-h-[400px] overflow-hidden rounded-sm group cursor-pointer shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800" 
                alt="Waste Management" 
                className="absolute inset-0 w-full h-full object-cover brightness-[0.4] group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 p-10 flex flex-col justify-end text-white">
                <h4 className="text-sm font-bold uppercase tracking-widest mb-4">Waste Management</h4>
                <p className="text-gray-200 text-sm leading-relaxed mb-8 font-light">
                  Learn about trash collection schedules, recycling programs, and how to dispose of hazardous materials.
                </p>
                <div className="pt-2">
                  <button className="text-xs font-bold underline underline-offset-8 uppercase">Learn more</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
