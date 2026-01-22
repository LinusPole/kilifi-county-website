
import React, { useState, useEffect, useRef } from 'react';
import { DEPARTMENTS_DATA, SERVICES_DATA, EVENTS_DATA } from '../constants';

interface NavbarProps {
  onNavigate: (page: any) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const q = searchQuery.toLowerCase();
      const results = [
        ...DEPARTMENTS_DATA.map(d => ({ ...d, type: 'Department' })),
        ...SERVICES_DATA.map(s => ({ ...s, type: 'Service' })),
        ...EVENTS_DATA.map(e => ({ ...e, type: 'Event' }))
      ].filter(item => 
        item.title.toLowerCase().includes(q) || 
        item.desc.toLowerCase().includes(q)
      );
      setSearchResults(results.slice(0, 5));
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const handleNavigate = (page: any) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] glass-nav border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer" 
            onClick={() => handleNavigate('home')}
          >
            <div className="w-4 h-4 bg-teal-600 rounded-full animate-pulse"></div>
            <span className="text-xl font-bold text-gray-900 tracking-tight whitespace-nowrap">Kilifi County Government</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex space-x-8 items-center h-full">
            <button 
              onClick={() => handleNavigate('home')}
              className={`text-sm font-medium transition-colors ${currentPage === 'home' ? 'text-teal-900' : 'text-gray-600 hover:text-teal-900'}`}
            >
              Home
            </button>

            {/* Our County Dropdown */}
            <div className="group relative h-full flex items-center">
              <button className={`text-sm font-medium flex items-center gap-1 transition-colors ${['about', 'history', 'team', 'partners', 'faq', 'governance', 'careers'].includes(currentPage) ? 'text-teal-900' : 'text-gray-600 hover:text-teal-900'}`}>
                Our County <span className="text-[10px] transition-transform group-hover:rotate-180">▼</span>
              </button>
              <div className="absolute top-full left-0 w-64 pt-0 opacity-0 scale-y-95 -translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:scale-y-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 origin-top">
                <div className="h-2 w-full"></div>
                <div className="bg-white border border-gray-100 shadow-xl py-6 rounded-sm">
                  <div className="flex flex-col space-y-4 px-8">
                    {['about', 'history', 'team', 'governance', 'partners', 'careers', 'faq'].map(p => (
                      <button key={p} onClick={() => handleNavigate(p)} className="text-left text-[#6b7280] hover:text-teal-800 text-sm font-light transition-colors capitalize">{p === 'about' ? 'About Kilifi' : p.replace('-', ' ')}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button onClick={() => handleNavigate('events')} className={`text-sm font-medium transition-colors ${currentPage === 'events' ? 'text-teal-900' : 'text-gray-600 hover:text-teal-900'}`}>Events</button>
            <button onClick={() => handleNavigate('departments')} className={`text-sm font-medium transition-colors ${currentPage === 'departments' ? 'text-teal-900' : 'text-gray-600 hover:text-teal-900'}`}>Departments</button>
            <button onClick={() => handleNavigate('services')} className={`text-sm font-medium transition-colors ${currentPage === 'services' ? 'text-teal-900' : 'text-gray-600 hover:text-teal-900'}`}>Services</button>
            
            {/* Search Toggle */}
            <div className="relative" ref={searchRef}>
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-gray-600 hover:text-teal-800 transition-colors"
                aria-label="Search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </button>

              {isSearchOpen && (
                <div className="absolute top-full right-0 w-80 mt-2 bg-white border border-gray-100 shadow-2xl rounded-sm p-4 animate-in fade-in slide-in-from-top-2">
                  <input 
                    type="text" 
                    autoFocus
                    placeholder="Search Kilifi..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-100 p-3 text-sm rounded-sm focus:outline-none focus:border-teal-600 transition"
                  />
                  {searchResults.length > 0 && (
                    <div className="mt-4 space-y-3">
                      {searchResults.map((result, i) => (
                        <button 
                          key={i} 
                          onClick={() => handleNavigate(result.page)}
                          className="w-full text-left p-3 hover:bg-gray-50 rounded-sm transition flex flex-col group"
                        >
                          <span className="text-[9px] font-bold text-teal-600 uppercase tracking-widest mb-1">{result.type}</span>
                          <span className="text-sm font-medium text-gray-900 group-hover:text-teal-800">{result.title}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  {searchQuery.length > 1 && searchResults.length === 0 && (
                    <div className="mt-4 text-center p-4 text-xs text-gray-400">No results found for "{searchQuery}"</div>
                  )}
                </div>
              )}
            </div>

            <button onClick={() => handleNavigate('contact')} className="bg-teal-800 text-white px-7 py-3 rounded-md text-sm font-semibold hover:bg-teal-900 transition shadow-sm">
              Contact us
            </button>
          </div>

          {/* Mobile UI Buttons */}
          <div className="lg:hidden flex items-center gap-4">
            <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="text-gray-600 p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-700 p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`fixed inset-0 bg-white z-[200] lg:hidden transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-center mb-12">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-teal-600 rounded-full"></div>
              <span className="text-lg font-bold">Kilifi County</span>
            </div>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-900 p-2">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          <div className="flex flex-col space-y-8">
            {['home', 'about', 'departments', 'services', 'events', 'careers', 'contact'].map(p => (
              <button 
                key={p} 
                onClick={() => handleNavigate(p)} 
                className="text-3xl font-medium text-gray-900 text-left capitalize"
              >
                {p}
              </button>
            ))}
          </div>

          <div className="mt-auto border-t border-gray-100 pt-12 space-y-4">
            <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Contact Info</p>
            <p className="text-lg font-medium text-gray-900">+254 (0) 722 000 000</p>
            <p className="text-gray-500">info@kilificonnect.go.ke</p>
          </div>
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-white z-[250] lg:hidden p-6 animate-in slide-in-from-top-full duration-300">
           <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold">Search</h3>
              <button onClick={() => setIsSearchOpen(false)} className="p-2 text-gray-900">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
           </div>
           <input 
              type="text" 
              autoFocus
              placeholder="What are you looking for?" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 border border-gray-100 p-5 text-lg rounded-sm focus:outline-none focus:border-teal-600 transition"
            />
            <div className="mt-8 space-y-6">
              {searchResults.map((result, i) => (
                <button 
                  key={i} 
                  onClick={() => handleNavigate(result.page)}
                  className="w-full text-left flex flex-col border-b border-gray-50 pb-4"
                >
                  <span className="text-[10px] font-bold text-teal-600 uppercase tracking-widest mb-1">{result.type}</span>
                  <span className="text-xl font-medium text-gray-900">{result.title}</span>
                </button>
              ))}
            </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
