
import React from 'react';

interface FooterProps {
  onNavigate: (page: any) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#002b2b] text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
           <div className="lg:col-span-4">
             <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={() => onNavigate('home')}>
               <div className="w-2 h-2 bg-white rounded-full"></div>
               <span className="font-bold text-xl tracking-tighter uppercase">Kilifi County Government</span>
             </div>
             <div className="space-y-4">
               <div className="flex items-center gap-4 text-sm font-medium border border-white/10 p-4 rounded hover:bg-white/5 transition cursor-pointer">
                 <span>📞</span> +254 (0) 722 000 000
               </div>
               <div className="flex items-center gap-4 text-sm font-medium border border-white/10 p-4 rounded hover:bg-white/5 transition cursor-pointer">
                 <span>✉️</span> info@kilificonnect.go.ke
               </div>
             </div>
           </div>
           
           <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-12 text-sm">
              <div>
                <h5 className="font-bold text-[10px] text-gray-400 uppercase tracking-widest mb-6">Home</h5>
                <ul className="space-y-3 text-gray-300 font-light">
                  <li><button onClick={() => onNavigate('home')} className="hover:text-white transition">Main Page</button></li>
                  <li><button onClick={() => onNavigate('careers')} className="hover:text-white transition">Careers</button></li>
                  <li><button onClick={() => onNavigate('events')} className="hover:text-white transition">Events</button></li>
                </ul>
              </div>
              <div>
                <h5 className="font-bold text-[10px] text-gray-400 uppercase tracking-widest mb-6">About</h5>
                <ul className="space-y-3 text-gray-300 font-light">
                  <li><button onClick={() => onNavigate('history')} className="hover:text-white transition">Our History</button></li>
                  <li><button onClick={() => onNavigate('governance')} className="hover:text-white transition">Governance</button></li>
                  <li><button onClick={() => onNavigate('team')} className="hover:text-white transition">Our Team</button></li>
                  <li><button onClick={() => onNavigate('about')} className="hover:text-white transition">About Kilifi</button></li>
                </ul>
              </div>
              <div>
                <h5 className="font-bold text-[10px] text-gray-400 uppercase tracking-widest mb-6">Explore</h5>
                <ul className="space-y-3 text-gray-300 font-light">
                  <li><button onClick={() => onNavigate('departments')} className="hover:text-white transition">Departments</button></li>
                  <li><button onClick={() => onNavigate('services')} className="hover:text-white transition">Services</button></li>
                  <li><button onClick={() => onNavigate('partners')} className="hover:text-white transition">Our Partners</button></li>
                  <li><button onClick={() => onNavigate('faq')} className="hover:text-white transition">FAQ</button></li>
                </ul>
              </div>
              <div>
                <h5 className="font-bold text-[10px] text-gray-400 uppercase tracking-widest mb-6">Contact</h5>
                <ul className="space-y-3 text-gray-300 font-light">
                  <li><button onClick={() => onNavigate('contact')} className="hover:text-white transition">Contact Us</button></li>
                  <li><button onClick={() => onNavigate('contact')} className="hover:text-white transition">Request Support</button></li>
                </ul>
                <div className="flex gap-4 mt-6">
                  <span className="text-gray-400 hover:text-white cursor-pointer transition">Facebook</span>
                  <span className="text-gray-400 hover:text-white cursor-pointer transition">Twitter</span>
                </div>
              </div>
           </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center text-[11px] text-gray-400 pt-12 border-t border-white/10">
          <p>© Kilifi County. All Rights Reserved. Licensing.</p>
          <p className="tracking-widest uppercase">Built for Kilifi County Government</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
