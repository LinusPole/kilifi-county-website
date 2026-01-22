
import React from 'react';

// Added DepartmentDetailProps to fix onNavigate type error
interface DepartmentDetailProps {
  onNavigate: (page: any) => void;
}

const DepartmentDetail: React.FC<DepartmentDetailProps> = ({ onNavigate }) => {
  return (
    <div className="pt-20">
      {/* Hero Section with Background Image */}
      <section className="relative h-[600px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
            alt="Office background" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        <div className="relative z-10 text-center">
          <span className="text-teal-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-6 block">Department</span>
          <h1 className="text-6xl md:text-8xl font-medium tracking-tight uppercase">Governor's Office</h1>
        </div>
      </section>

      {/* Main Info Section */}
      <section className="max-w-7xl mx-auto px-6 py-32 grid grid-cols-1 lg:grid-cols-12 gap-20">
        {/* Left: Head of Department */}
        <div className="lg:col-span-4">
          <div className="aspect-[4/5] bg-gray-100 mb-10 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
              alt="Hon. Gideon Mung'aro" 
              className="w-full h-full object-cover grayscale"
            />
          </div>
          <div>
            <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-2 block">Governor of Kilifi</span>
            <h3 className="text-3xl font-medium text-gray-900">Hon. Gideon Mung'aro</h3>
          </div>
        </div>

        {/* Right: Content & Contacts */}
        <div className="lg:col-span-8">
          <div className="mb-20">
            <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-6 block">About the Department</span>
            <h2 className="text-5xl font-medium text-gray-900 mb-8 leading-tight">
              Leading the County & representing the community
            </h2>
            <div className="text-gray-500 text-lg leading-relaxed font-light space-y-6">
              <p>
                The Governor's Office oversees all county operations, sets policy directions, and serves as the primary representative of Kilifi County. This office works closely with the County Assembly, business leaders, and community organizations to foster growth and development.
              </p>
              <div>
                <p className="font-medium text-gray-800 mb-4">Key Responsibilities:</p>
                <ul className="space-y-3 list-disc pl-5">
                  <li>Establishing county-wide policies and initiatives.</li>
                  <li>Overseeing economic development strategies.</li>
                  <li>Representing Kilifi in national and international forums.</li>
                  <li>Managing public relations and citizen engagement.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-16 border-t border-gray-100">
            <h3 className="text-3xl font-medium text-gray-900 mb-8">Contacts</h3>
            <div className="flex flex-wrap gap-12">
              <div className="flex items-center gap-4 text-gray-600">
                <span className="text-teal-600">✉️</span>
                <span className="text-sm">governor@kilificounty.go.ke</span>
              </div>
              <div className="flex items-center gap-4 text-gray-600">
                <span className="text-teal-600">📞</span>
                <span className="text-sm">+254 (0) 722 000 000</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-gray-50 py-32 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div className="max-w-2xl">
              <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-6 block">Services</span>
              <h2 className="text-5xl font-medium text-gray-900 leading-tight">
                Kilifi offers diverse services to enhance the quality of life.
              </h2>
            </div>
            <button 
              onClick={() => onNavigate('services')}
              className="bg-[#003d3d] text-white px-8 py-3 rounded-sm text-sm font-semibold hover:bg-teal-900 transition mt-8 md:mt-0"
            >
              All services
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Service 1 */}
            <div className="group">
              <div className="aspect-video bg-gray-200 mb-8 overflow-hidden rounded-sm">
                <img src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800" alt="Waste Management" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Waste Management</h4>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 font-light">
                Learn about trash collection schedules, recycling programs, and how to dispose of hazardous materials properly.
              </p>
              <a href="#" className="text-xs font-bold text-gray-900 underline underline-offset-8 decoration-gray-300 hover:decoration-teal-600 transition-colors uppercase">Learn more</a>
            </div>

            {/* Service 2 */}
            <div className="group">
              <div className="aspect-video bg-gray-200 mb-8 overflow-hidden rounded-sm">
                <img src="https://images.unsplash.com/photo-1574680096145-d05b474e2158?auto=format&fit=crop&q=80&w=800" alt="Public Safety" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Public Safety</h4>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 font-light">
                Stay informed about policing, healthcare safety, and emergency services ensuring a safe community for all residents.
              </p>
              <a href="#" className="text-xs font-bold text-gray-900 underline underline-offset-8 decoration-gray-300 hover:decoration-teal-600 transition-colors uppercase">Learn more</a>
            </div>

            {/* Service 3 (Special card design) */}
            <div className="relative h-full min-h-[400px] overflow-hidden rounded-sm group">
              <img src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800" alt="Permits" className="absolute inset-0 w-full h-full object-cover brightness-[0.3] group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 p-10 flex flex-col justify-end text-white">
                <h4 className="text-sm font-bold uppercase tracking-widest mb-4">Permits & Licenses</h4>
                <p className="text-gray-200 text-sm leading-relaxed mb-8 font-light">
                  Apply for building permits, business licenses, and more through our streamlined online portal.
                </p>
                <a href="#" className="text-xs font-bold underline underline-offset-8 uppercase">Learn more</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DepartmentDetail;
