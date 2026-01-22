
import React from 'react';

const EVENTS_DATA = [
  {
    title: "RIVERVIEW ARTS FESTIVAL",
    date: "FEBRUARY 19, 2025 - FEBRUARY 19, 2025",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800",
    desc: "Celebrate local artists, musicians, and performers at this annual event featuring exhibitions, live performances, and interactive."
  },
  {
    title: "COMMUNITY CLEANUP & GREEN DAY",
    date: "MAY 21, 2025 - MAY 21, 2025",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
    desc: "Volunteers will plant trees, clean up parks, and learn about sustainable living from local environmental groups."
  },
  {
    title: "RIVERVIEW FARMERS MARKET",
    date: "MAY 24, 2025 - MAY 24, 2025",
    image: "https://images.unsplash.com/photo-1488459711615-de61859233bd?auto=format&fit=crop&q=80&w=800",
    desc: "Support local farmers and artisans while enjoying fresh produce, handmade goods, and delicious treats."
  },
  {
    title: "SUMMER IN THE PARK CONCERT SERIES",
    date: "JULY 9, 2025 - JULY 12, 2025",
    image: "https://images.unsplash.com/photo-1459749411177-042180ce673c?auto=format&fit=crop&q=80&w=800",
    desc: "Enjoy free live music every Friday evening throughout the summer at Riverview Park."
  },
  {
    title: "INDEPENDENCE DAY FIREWORKS & PARADE",
    date: "AUGUST 15, 2025 - AUGUST 15, 2025",
    image: "https://images.unsplash.com/photo-1533230393619-bcad81548223?auto=format&fit=crop&q=80&w=800",
    desc: "Celebrate Independence Day with the Riverview community in a night to remember."
  },
  {
    title: "RIVERVIEW BICYCLE RACE & FAMILY RIDE",
    date: "SEPTEMBER 29, 2025 - SEPTEMBER 29, 2025",
    image: "https://images.unsplash.com/photo-1541625602330-2244a247a821?auto=format&fit=crop&q=80&w=800",
    desc: "A festival area will feature live music, food vendors, and cycling workshops."
  }
];

interface EventsProps {
  onSelectEvent: () => void;
}

const Events: React.FC<EventsProps> = ({ onSelectEvent }) => {
  return (
    <div className="pt-20">
      {/* Events Hero Section */}
      <section className="bg-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-8 block">Events</span>
          <h1 className="text-6xl md:text-[100px] font-medium text-[#2d2e2e] leading-[0.95] tracking-tight mb-20 max-w-5xl uppercase">
            STAY CONNECTED, <span className="text-gray-400">GET <br /> CELEBRATE RIVERVIEW!</span>
          </h1>
        </div>
      </section>

      {/* Hero Panoramic Image */}
      <div className="w-full h-[450px] overflow-hidden mb-32">
        <img 
          src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=2000" 
          alt="Riverview Festival Scene" 
          className="w-full h-full object-cover grayscale-[0.2]"
        />
      </div>

      {/* Main Events Grid Section */}
      <section className="max-w-7xl mx-auto px-6 pb-40">
        <div className="mb-24">
          <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-6 block uppercase">Upcoming Events</span>
          <h2 className="text-5xl font-medium text-[#2d2e2e] mb-8 max-w-3xl leading-tight">
            Riverview hosts a vibrant year-round calendar of exciting events.
          </h2>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {EVENTS_DATA.map((event, idx) => (
            <div key={idx} className="group cursor-pointer" onClick={onSelectEvent}>
              <div className="aspect-[4/3] bg-gray-100 mb-8 overflow-hidden rounded-sm">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
              </div>
              <div className="space-y-4">
                <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.2em] block">
                  {event.date}
                </span>
                <h3 className="text-sm font-bold text-[#1f2937] tracking-wider uppercase leading-snug">
                  {event.title}
                </h3>
                <p className="text-[#6b7280] text-sm leading-relaxed font-light line-clamp-3">
                  {event.desc}
                </p>
                <div className="pt-2">
                  <button className="text-[11px] font-bold text-[#1f2937] underline underline-offset-[12px] decoration-gray-300 hover:decoration-teal-600 transition-colors uppercase tracking-widest">
                    Learn more
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Events;
