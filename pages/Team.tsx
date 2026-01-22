
import React from 'react';

interface TeamProps {
  onNavigate: (page: any) => void;
}

const TEAM = [
  { 
    category: "COUNTY LEADERSHIP",
    members: [
      { name: "Hon. Gideon Mung'aro", role: "Governor", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600", bio: "Leading Kilifi with a focus on sustainable growth, coastal blue economy development, and community inclusion." },
      { name: "Michael Turner", role: "County Secretary", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600", bio: "Michael oversees the day-to-day operations of the county executive, ensuring efficiency and transparency across all departments." }
    ]
  },
  {
    category: "EXECUTIVE COMMITTEE MEMBERS",
    members: [
      { name: "Mark Dawson", role: "CEC Public Works", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=600", bio: "Mark leads our infrastructure projects, from coastal road maintenance to large-scale county development." },
      { name: "Rachel Bennett", role: "CEC Economic Development", image: "https://images.unsplash.com/photo-1598550874175-4d0fe4a2c90d?auto=format&fit=crop&q=80&w=600", bio: "Rachel is dedicated to attracting global investment and supporting local agro-processing to create a thriving county economy." }
    ]
  }
];

const Team: React.FC<TeamProps> = ({ onNavigate }) => {
  return (
    <div className="pt-20">
      <section className="bg-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-teal-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-8 block">Our People</span>
          <h1 className="text-6xl md:text-[100px] font-medium text-[#2d2e2e] leading-[0.95] tracking-tight mb-20 max-w-5xl uppercase">
            THE PROFESSIONALS <span className="text-gray-400">BEHIND <br /> THE PROGRESS.</span>
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <h2 className="text-4xl font-medium text-[#2d2e2e] leading-tight">Our team is composed of dedicated individuals who are passionate about serving Kilifi County.</h2>
            <p className="text-[#6b7280] text-lg leading-relaxed font-light pt-4">From coastal planners to safety officers, every member of our staff contributes to making Kilifi a safe, vibrant, and prosperous place to work. We believe in transparency and regional growth.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-40">
        {TEAM.map((group, groupIdx) => (
            <div key={groupIdx} className="mb-32 last:mb-0">
                <div className="flex items-center gap-6 mb-16">
                    <h3 className="text-[10px] font-bold text-teal-600 uppercase tracking-[0.4em] whitespace-nowrap">{group.category}</h3>
                    <div className="h-[1px] w-full bg-gray-100"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {group.members.map((member, idx) => (
                        <div key={idx} className="group flex flex-col md:flex-row gap-8 bg-gray-50/50 p-8 rounded-sm hover:bg-white hover:shadow-xl transition-all duration-500 border border-transparent hover:border-gray-100">
                            <div className="w-full md:w-48 h-64 md:h-auto overflow-hidden rounded-sm grayscale group-hover:grayscale-0 transition-all duration-700 shrink-0">
                                <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                            </div>
                            <div className="flex flex-col justify-center">
                                <h4 className="text-2xl font-medium text-[#1f2937] mb-1">{member.name}</h4>
                                <p className="text-[10px] font-bold text-teal-600 uppercase tracking-widest mb-6">{member.role}</p>
                                <p className="text-[#6b7280] text-sm leading-relaxed font-light">{member.bio}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        ))}

        <div className="mt-40 bg-[#004242] text-white p-16 md:p-24 rounded-sm relative overflow-hidden text-center">
            <div className="relative z-10 max-w-2xl mx-auto">
                <span className="text-teal-300 text-[10px] font-bold uppercase tracking-[0.4em] mb-8 block">Careers</span>
                <h2 className="text-4xl md:text-5xl font-medium mb-8">Want to help shape the future of our county?</h2>
                <p className="text-teal-50/60 text-lg font-light mb-12">We are always looking for talented and passionate individuals to join our team. Explore our current openings.</p>
                <button onClick={() => onNavigate('careers')} className="bg-teal-600 hover:bg-teal-500 text-white px-12 py-4 rounded-sm text-sm font-bold transition shadow-lg">
                    View Open Positions
                </button>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        </div>
      </section>
    </div>
  );
};

export default Team;
