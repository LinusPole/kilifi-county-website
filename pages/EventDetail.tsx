
import React from 'react';

interface EventDetailProps {
  onBack: () => void;
}

const EventDetail: React.FC<EventDetailProps> = ({ onBack }) => {
  return (
    <div className="pt-20">
      {/* Event Header Section */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="pt-10">
            <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-10 block">About the event</span>
            <h1 className="text-6xl md:text-8xl font-medium text-[#2d2e2e] leading-[1.0] tracking-tight mb-12 uppercase max-w-lg">
              RIVERVIEW ARTS FESTIVAL
            </h1>
            
            <div className="flex flex-wrap gap-x-10 gap-y-6 mb-12 text-[#6b7280]">
              <div className="flex items-center gap-3">
                <span className="text-teal-600 text-xs">📍</span>
                <span className="text-[10px] font-bold uppercase tracking-widest">DOWNTOWN RIVERVIEW</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-teal-600 text-xs">📅</span>
                <span className="text-[10px] font-bold uppercase tracking-widest">FEBRUARY 19, 2025 - FEBRUARY 19, 2025</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-teal-600 text-xs">💵</span>
                <span className="text-[10px] font-bold uppercase tracking-widest">FREE</span>
              </div>
            </div>

            <button className="bg-[#003d3d] text-white px-10 py-4 rounded-sm text-sm font-bold hover:bg-teal-900 transition shadow-md">
              Register for the event
            </button>
          </div>

          <div className="aspect-square lg:aspect-[4/3] rounded-sm overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1200" 
              alt="Riverview Arts Festival Mural" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Event Description Content */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-t border-gray-100">
        <div className="max-w-4xl lg:ml-[50%] lg:pl-16">
          <div className="space-y-8 text-[#6b7280] text-sm leading-relaxed font-light">
            <p>
              Celebrate creativity at the Riverview Arts Festival, a two-day event showcasing the city's vibrant arts scene. 
              Stroll through the Downtown Art District and experience live art demonstrations, gallery exhibits, and 
              interactive workshops led by local and regional artists.
            </p>

            <div>
              <h2 className="text-4xl font-medium text-[#2d2e2e] mb-8">Festival Highlights:</h2>
              <ul className="space-y-4 list-none">
                <li className="flex gap-4">
                  <span className="text-teal-600">•</span>
                  <span>Art exhibits featuring paintings, sculptures, and photography</span>
                </li>
                <li className="flex gap-4">
                  <span className="text-teal-600">•</span>
                  <span>Live mural painting and street art showcases</span>
                </li>
                <li className="flex gap-4">
                  <span className="text-teal-600">•</span>
                  <span>Hands-on workshops for all ages</span>
                </li>
                <li className="flex gap-4">
                  <span className="text-teal-600">•</span>
                  <span>Artisan market with handcrafted goods and jewelry</span>
                </li>
                <li className="flex gap-4">
                  <span className="text-teal-600">•</span>
                  <span>Live music, food vendors, and street performances</span>
                </li>
              </ul>
            </div>

            <p>
              Whether you're an art enthusiast, a collector, or just looking for an inspiring weekend, the Riverview Arts 
              Festival is the perfect place to experience the city's creative spirit.
            </p>
          </div>
        </div>
      </section>

      {/* Suggestions Section */}
      <section className="bg-white py-32 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-20">
            <div className="lg:col-span-5">
              <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.2em] mb-6 block uppercase">Events</span>
              <h2 className="text-6xl font-medium text-[#2d2e2e] leading-tight">
                You may also be interested
              </h2>
            </div>
            <div className="lg:col-span-7 flex justify-start lg:justify-end pb-2">
              <button 
                onClick={onBack}
                className="bg-[#126b6b] text-white px-10 py-4 rounded-sm text-sm font-bold hover:bg-teal-900 transition-colors"
              >
                See all events
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
             {/* Suggested Card 1 */}
             <div className="group cursor-pointer">
               <div className="aspect-[16/10] overflow-hidden rounded-sm mb-8">
                 <img 
                   src="https://images.unsplash.com/photo-1459749411177-042180ce673c?auto=format&fit=crop&q=80&w=1200" 
                   alt="Summer in the Park" 
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                 />
               </div>
               <div className="space-y-4">
                 <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.2em]">JULY 9, 2025 - JULY 12, 2025</span>
                 <h3 className="text-2xl font-bold text-[#1f2937] tracking-tight uppercase leading-snug">SUMMER IN THE PARK CONCERT SERIES</h3>
                 <p className="text-[#6b7280] text-sm leading-relaxed font-light">
                   Enjoy free live music every Friday evening throughout the summer at Riverview Park.
                 </p>
                 <div className="pt-2">
                   <button className="text-[11px] font-bold text-[#1f2937] underline underline-offset-[12px] decoration-gray-300 hover:decoration-teal-600 transition-all uppercase tracking-widest">
                     Learn more
                   </button>
                 </div>
               </div>
             </div>

             {/* Suggested Card 2 */}
             <div className="group cursor-pointer">
               <div className="aspect-[16/10] overflow-hidden rounded-sm mb-8">
                 <img 
                   src="https://images.unsplash.com/photo-1488459711615-de61859233bd?auto=format&fit=crop&q=80&w=1200" 
                   alt="Farmers Market" 
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                 />
               </div>
               <div className="space-y-4">
                 <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.2em]">MAY 24, 2025 - MAY 24, 2025</span>
                 <h3 className="text-2xl font-bold text-[#1f2937] tracking-tight uppercase leading-snug">RIVERVIEW FARMERS MARKET</h3>
                 <p className="text-[#6b7280] text-sm leading-relaxed font-light">
                   Support local farmers and artisans while enjoying fresh produce, handmade goods, and delicious treats.
                 </p>
                 <div className="pt-2">
                   <button className="text-[11px] font-bold text-[#1f2937] underline underline-offset-[12px] decoration-gray-300 hover:decoration-teal-600 transition-all uppercase tracking-widest">
                     Learn more
                   </button>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EventDetail;
