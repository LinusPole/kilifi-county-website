
import React from 'react';
import Hero from '../components/Hero';
import CTABanner from '../components/CTABanner';

const JOBS = [
  { title: "Senior Urban Planner", dept: "Infrastructure", type: "Full-Time", level: "Senior", id: "KIC-001" },
  { title: "Investment Analyst", dept: "Economic Development", type: "Full-Time", level: "Mid-Level", id: "KIC-002" },
  { title: "Public Relations Officer", dept: "Governor's Office", type: "Contract", level: "Mid-Level", id: "KIC-003" },
  { title: "Environmental Safety Inspector", dept: "Public Works", type: "Full-Time", level: "Junior", id: "KIC-004" }
];

const Careers: React.FC = () => {
  return (
    <div className="pt-20">
      <Hero 
        label="Opportunities"
        title="BUILD YOUR CAREER IN KILIFI."
      />

      <section className="max-w-7xl mx-auto px-6 pb-40">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
           <div className="max-w-xl">
              <h2 className="text-3xl font-medium text-gray-900 mb-6">Join a team that drives regional transformation.</h2>
              <p className="text-gray-500 font-light">We offer a dynamic working environment focused on innovation, community service, and professional excellence. Join us in making Kilifi a global investment destination.</p>
           </div>
           <div className="flex gap-4">
              <div className="text-center px-10 py-6 bg-gray-50 rounded-sm">
                 <span className="text-3xl font-medium text-gray-900 block">04</span>
                 <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active Openings</span>
              </div>
           </div>
        </div>

        <div className="space-y-0">
           <div className="hidden md:grid grid-cols-12 px-8 py-4 bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              <div className="col-span-5">Position</div>
              <div className="col-span-3">Department</div>
              <div className="col-span-2">Type</div>
              <div className="col-span-2 text-right">Action</div>
           </div>
           
           {JOBS.map((job) => (
              <div key={job.id} className="grid grid-cols-1 md:grid-cols-12 items-center px-8 py-10 border-b border-gray-100 hover:bg-teal-50/30 transition group cursor-pointer">
                 <div className="col-span-5 mb-4 md:mb-0">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-teal-800 transition-colors uppercase tracking-tight">{job.title}</h3>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{job.id} • {job.level}</span>
                 </div>
                 <div className="col-span-3 mb-2 md:mb-0">
                    <span className="text-sm text-gray-500 font-light">{job.dept}</span>
                 </div>
                 <div className="col-span-2 mb-6 md:mb-0">
                    <span className="inline-block px-3 py-1 bg-gray-100 text-[9px] font-bold text-gray-600 uppercase tracking-widest rounded-full">{job.type}</span>
                 </div>
                 <div className="col-span-2 text-left md:text-right">
                    <button className="text-xs font-bold text-teal-800 underline underline-offset-8 decoration-teal-200 hover:decoration-teal-600 transition-all uppercase tracking-widest">Apply Now</button>
                 </div>
              </div>
           ))}
        </div>

        <div className="mt-32">
          <CTABanner 
            label="Talent Pool"
            title="Don't see a position that matches your skills?"
            description="Upload your CV to our talent pool, and we'll reach out when a suitable opportunity arises."
            buttonText="Upload Resume"
            onClick={() => {}}
            variant="dark"
          />
        </div>
      </section>
    </div>
  );
};

export default Careers;
