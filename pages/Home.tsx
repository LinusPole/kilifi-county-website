
import React from 'react';
import SectionHeader from '../components/SectionHeader';

interface HomeProps {
  onNavigate: (page: any) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center hero-bg text-white">
        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 pt-20">
          <div>
            <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-[1.1] tracking-tight uppercase">
              CONNECTING YOU <br/> TO YOUR <span className="font-light italic">FUTURE.</span>
            </h1>
            <div className="max-w-md">
              <p className="text-lg text-gray-100 mb-10 leading-relaxed font-light">
                Stay informed about investment services, upcoming opportunities, and the latest news. Explore resources to build a legacy in Kilifi County.
              </p>
              <button onClick={() => onNavigate('about')} className="bg-teal-600 hover:bg-teal-700 text-white px-10 py-4 rounded-md font-semibold transition-all">
                About our County
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Centered About Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader 
            label="About"
            title="Discover the vibrant heart of Kilifi County."
            centered
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left mb-20">
            <div className="space-y-4 border-t border-gray-100 pt-10">
              <div className="text-2xl text-teal-800">👑</div>
              <h3 className="text-lg font-bold text-gray-900 tracking-tight">A County with a Rich Heritage</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-light">
                Kilifi County has grown from a historic coastal trade center into a bustling economic hub.
              </p>
            </div>
            <div className="space-y-4 border-t border-gray-100 pt-10">
              <div className="text-2xl text-teal-800">🏢</div>
              <h3 className="text-lg font-bold text-gray-900 tracking-tight">Vibrant Communities</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-light">
                Kilifi is made up of diverse sub-counties, each with its own unique charm and potential.
              </p>
            </div>
            <div className="space-y-4 border-t border-gray-100 pt-10">
              <div className="text-2xl text-teal-800">🌳</div>
              <h3 className="text-lg font-bold text-gray-900 tracking-tight">Nature and Outdoor Spaces</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-light">
                Kilifi boasts pristine beaches, mangroves, and nature reserves for outdoor recreation.
              </p>
            </div>
          </div>

          <div className="text-center">
            <button onClick={() => onNavigate('about')} className="bg-[#004d4d] text-white px-10 py-3.5 rounded-md text-sm font-semibold hover:bg-teal-900 transition shadow-sm">
              About the County
            </button>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <SectionHeader 
                  label="Events"
                  title="Upcoming interesting events in our County."
                />
              </div>
              <div className="mt-auto pt-12">
                <button onClick={() => onNavigate('events')} className="bg-[#126b6b] text-white px-10 py-4 rounded-md text-sm font-bold hover:bg-teal-900 transition-colors">
                  See upcoming events
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              <div className="group cursor-pointer" onClick={() => onNavigate('events')}>
                <div className="aspect-[4/3] overflow-hidden rounded-sm mb-6 bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1200" alt="Arts Festival" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="space-y-4">
                  <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.2em]">February 19, 2025</span>
                  <h3 className="text-xl font-bold text-gray-900 tracking-tight uppercase">Kilifi Cultural Festival</h3>
                  <p className="text-gray-500 text-sm leading-relaxed font-light line-clamp-2">Celebrate local artists and performers at this annual event.</p>
                </div>
              </div>

              <div className="group cursor-pointer" onClick={() => onNavigate('events')}>
                <div className="aspect-[4/3] overflow-hidden rounded-sm mb-6 bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1459749411177-042180ce673c?auto=format&fit=crop&q=80&w=1200" alt="Concert Series" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="space-y-4">
                  <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.2em]">July 9, 2025</span>
                  <h3 className="text-xl font-bold text-gray-900 tracking-tight uppercase">Coastal Concert Series</h3>
                  <p className="text-gray-500 text-sm leading-relaxed font-light line-clamp-2">Enjoy free live music every Friday evening throughout the summer.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader 
            label="Departments"
            title="Our specialized departments driving growth and innovation."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
            {[
              { icon: '🏛️', title: "Governor's Office", desc: "Setting the strategic vision and policy direction for Kilifi's sustainable development." },
              { icon: '📈', title: "Economic Development", desc: "Fostering an enabling environment for trade, industry, and investment opportunities." },
              { icon: '🛡️', title: "Public Safety", desc: "Ensuring a safe environment for residents and investors." }
            ].map((dept, i) => (
              <div key={i} className="group cursor-pointer" onClick={() => onNavigate('departments')}>
                <div className="w-14 h-14 bg-white border border-gray-100 flex items-center justify-center text-2xl mb-8 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300 rounded-sm shadow-sm">
                  {dept.icon}
                </div>
                <h3 className="text-sm font-bold text-gray-900 tracking-wider mb-4 uppercase">{dept.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed font-light mb-6 line-clamp-2">{dept.desc}</p>
                <div className="w-8 h-[1px] bg-gray-300 group-hover:w-16 group-hover:bg-teal-600 transition-all duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid (Teal Section) */}
      <section className="bg-[#004242] py-24 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-xl">
              <SectionHeader 
                label="Services"
                title="Kilifi offers diverse services to enhance the quality of investment."
                light
              />
            </div>
            <button onClick={() => onNavigate('services')} className="mb-8 bg-teal-600/30 border border-teal-500/50 hover:bg-teal-600/50 px-6 py-2.5 rounded-md text-sm transition">
              All services
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'PERMITS & LICENSES', img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800' },
              { title: 'LAND MANAGEMENT', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800' },
              { title: 'PUBLIC SAFETY', img: 'https://images.unsplash.com/photo-1574680096145-d05b474e2158?auto=format&fit=crop&q=80&w=800' }
            ].map((s, idx) => (
              <div key={idx} className="group relative h-[400px] cursor-pointer overflow-hidden rounded-sm" onClick={() => onNavigate('services')}>
                <img src={s.img} alt={s.title} className="w-full h-full object-cover grayscale brightness-50 group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h4 className="text-lg font-bold mb-2 tracking-wide uppercase">{s.title}</h4>
                  <p className="text-xs text-gray-300 mb-6 opacity-0 group-hover:opacity-100 transition-opacity">Access our portal for regional certifications.</p>
                  <span className="text-xs font-bold underline underline-offset-8 uppercase">Learn more</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="bg-white py-32 text-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div>
                <SectionHeader 
                  label="County Leadership"
                  title="Meet Your Local Government"
                  description="Kilifi County is made up of diverse neighborhoods, each with its own unique charm. From the lively towns to quiet coastal villages, there's a place for everyone."
                />
              </div>
              <div className="flex flex-wrap gap-8 pt-4">
                {['Transparency', 'Accountability', 'Community'].map((v) => (
                   <div key={v} className="flex items-center gap-3">
                     <div className="w-5 h-5 rounded-full border border-teal-600 flex items-center justify-center text-[10px] text-teal-600 font-bold">✓</div>
                     <span className="text-sm font-medium tracking-wide">{v}</span>
                   </div>
                ))}
              </div>
              <div className="pt-8">
                <button onClick={() => onNavigate('team')} className="bg-[#126b6b] hover:bg-[#1a8585] text-white px-10 py-4 rounded-md text-sm font-bold transition-all shadow-md">
                  Meet our professionals
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
                <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200" alt="Leadership" className="w-full h-full object-cover grayscale-[0.1]" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
