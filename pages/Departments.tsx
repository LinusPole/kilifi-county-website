
import React from 'react';
import { DEPARTMENTS_DATA } from '../constants';
import Hero from '../components/Hero';
import SectionHeader from '../components/SectionHeader';

const EXTENDED_DEPARTMENTS = [
  ...DEPARTMENTS_DATA,
  {
    icon: '🏗️',
    title: "PUBLIC WORKS",
    desc: "Manages the maintenance of infrastructure and county projects.",
    head: "Mark Dawson",
    phone: "+254 (0) 722 000 000",
    email: "works@kilificounty.go.ke"
  },
  {
    icon: '🚌',
    title: "TRANSPORTATION",
    desc: "Develops and maintains public transportation options and road networks.",
    head: "Thomas Whitaker",
    phone: "+254 (0) 722 000 000",
    email: "transport@kilificounty.go.ke"
  }
];

interface DepartmentsProps {
  onSelectDepartment: () => void;
}

const Departments: React.FC<DepartmentsProps> = ({ onSelectDepartment }) => {
  return (
    <div className="pt-20">
      <Hero 
        label="Departments"
        title="WORKING TOGETHER FOR A BETTER KILIFI."
      />

      <div className="w-full h-[500px] overflow-hidden mb-32">
        <img 
          src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=2000" 
          alt="Kilifi Urban Scape" 
          className="w-full h-full object-cover"
        />
      </div>

      <section className="max-w-7xl mx-auto px-6 pb-40">
        <SectionHeader 
          label="Our Government"
          title="Our government is organized into several departments."
          description="Our dedicated departments and staff are here to provide support, resources, and solutions that meet the evolving needs of our community."
        />

        <div className="space-y-0">
          {EXTENDED_DEPARTMENTS.map((dept, idx) => (
            <div 
              key={idx} 
              onClick={onSelectDepartment}
              className="border-t border-gray-100 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start hover:bg-gray-50/50 transition-colors px-4 -mx-4 cursor-pointer group"
            >
              <div className="lg:col-span-5 flex gap-6">
                <div className="text-2xl pt-1 bg-gray-100 w-12 h-12 flex items-center justify-center rounded-sm group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors">
                  {dept.icon}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1f2937] tracking-wider mb-3 group-hover:text-teal-800 transition-colors">{dept.title}</h3>
                  <p className="text-[#6b7280] text-sm leading-relaxed font-light pr-8">
                    {dept.desc}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <p className="text-[10px] text-teal-600 font-bold uppercase tracking-widest mb-2">Head:</p>
                  <p className="text-sm font-medium text-[#1f2937]">{(dept as any).head || 'Hon. Gideon Mung\'aro'}</p>
                </div>
                <div>
                  <p className="text-[10px] text-teal-600 font-bold uppercase tracking-widest mb-2">Phone:</p>
                  <p className="text-sm font-medium text-[#1f2937]">{(dept as any).phone || '+254 (0) 722 000 000'}</p>
                </div>
                <div>
                  <p className="text-[10px] text-teal-600 font-bold uppercase tracking-widest mb-2">Email:</p>
                  <p className="text-sm font-medium text-[#1f2937]">{(dept as any).email || 'contact@kilifi.go.ke'}</p>
                </div>
              </div>
            </div>
          ))}
          <div className="border-t border-gray-100"></div>
        </div>
      </section>
    </div>
  );
};

export default Departments;
