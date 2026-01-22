
import React from 'react';

const TIMELINE = [
  { year: "1885", title: "The Foundation", desc: "Riverview was established as a strategic port town on the Kilifi coast, serving as a hub for regional trade and maritime activities." },
  { year: "1920", title: "Urban Expansion", desc: "Following the first World War, the city saw its first major wave of infrastructure development, including the iconic Riverview Bridge." },
  { year: "1963", title: "Independence Era", desc: "The city played a pivotal role in the region's movement towards self-governance, hosting major administrative centers for the newly independent nation." },
  { year: "1990", title: "Industrial Boom", desc: "A period of rapid economic growth driven by the expansion of the cashew nut processing and cement industries." },
  { year: "2010", title: "Digital Transformation", desc: "Launch of the 'Connect Riverview' initiative, laying the groundwork for the modern digital infrastructure we enjoy today." },
  { year: "Present", title: "Sustainable Future", desc: "Today, we are leading the way in green energy and blue economy initiatives, ensuring a legacy for generations to come." }
];

const History: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-8 block">Our Legacy</span>
          <h1 className="text-6xl md:text-[100px] font-medium text-[#2d2e2e] leading-[0.95] tracking-tight mb-20 max-w-5xl uppercase">
            A JOURNEY THROUGH <span className="text-gray-400">TIME & TRIUMPH.</span>
          </h1>
        </div>
      </section>

      {/* Historical Panoramic */}
      <div className="w-full h-[500px] overflow-hidden mb-32 relative">
        <div className="absolute inset-0 bg-black/30 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1490131784822-b462f09c6563?auto=format&fit=crop&q=80&w=2000" 
          alt="Vintage City Scape" 
          className="w-full h-full object-cover sepia-[0.3]"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
            <h2 className="text-white text-4xl md:text-6xl font-light italic tracking-widest opacity-80">Established 1885</h2>
        </div>
      </div>

      {/* Narrative Section */}
      <section className="max-w-7xl mx-auto px-6 pb-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-40">
            <div>
                <h3 className="text-4xl font-medium text-[#2d2e2e] mb-10 leading-tight">The story of Riverview is one of resilience and vision.</h3>
                <p className="text-[#6b7280] text-lg leading-relaxed font-light">
                    From its humble beginnings as a riverside settlement to its current status as a beacon of innovation on the Kilifi coast, every brick laid and every decision made has been with the community in mind.
                </p>
            </div>
            <div className="space-y-8 pt-10">
                <p className="text-[#6b7280] text-base leading-relaxed font-light">
                    Our ancestors saw the potential in the confluence of river and sea. They built more than just buildings; they built a spirit of collaboration that persists to this day.
                </p>
                <div className="p-8 border-l-2 border-teal-600 bg-gray-50 italic text-gray-700">
                    "We don't just inherit the land from our ancestors; we borrow it from our children." — Ancient Kilifi Proverb
                </div>
            </div>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
            {TIMELINE.map((milestone, idx) => (
                <div key={idx} className="relative pt-12 border-t border-gray-100">
                    <span className="absolute top-[-1px] left-0 w-12 h-0.5 bg-teal-600"></span>
                    <span className="text-4xl font-bold text-gray-200 block mb-6">{milestone.year}</span>
                    <h4 className="text-lg font-bold text-[#1f2937] tracking-wider uppercase mb-4">{milestone.title}</h4>
                    <p className="text-[#6b7280] text-sm leading-relaxed font-light">
                        {milestone.desc}
                    </p>
                </div>
            ))}
        </div>
      </section>
    </div>
  );
};

export default History;
