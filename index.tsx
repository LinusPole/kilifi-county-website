
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenAI } from "@google/genai";
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Departments from './pages/Departments';
import DepartmentDetail from './pages/DepartmentDetail';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import About from './pages/About';
import History from './pages/History';
import Team from './pages/Team';
import Partners from './pages/Partners';
import FAQ from './pages/FAQ';
import Governance from './pages/Governance';
import Contact from './pages/Contact';
import Careers from './pages/Careers';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'departments' | 'department-detail' | 'services' | 'service-detail' | 'events' | 'event-detail' | 'about' | 'history' | 'team' | 'partners' | 'faq' | 'governance' | 'contact' | 'careers'>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'departments':
        return <Departments onSelectDepartment={() => setCurrentPage('department-detail')} />;
      case 'department-detail':
        return <DepartmentDetail onNavigate={setCurrentPage} />;
      case 'services':
        return <Services onSelectService={() => setCurrentPage('service-detail')} />;
      case 'service-detail':
        return <ServiceDetail onBack={() => setCurrentPage('services')} />;
      case 'events':
        return <Events onSelectEvent={() => setCurrentPage('event-detail')} />;
      case 'event-detail':
        return <EventDetail onBack={() => setCurrentPage('events')} />;
      case 'about':
        return <About onNavigate={setCurrentPage} />;
      case 'history':
        return <History />;
      case 'team':
        return <Team onNavigate={setCurrentPage} />;
      case 'partners':
        return <Partners onNavigate={setCurrentPage} />;
      case 'faq':
        return <FAQ onNavigate={setCurrentPage} />;
      case 'governance':
        return <Governance />;
      case 'contact':
        return <Contact />;
      case 'careers':
        return <Careers />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden flex flex-col">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
      
      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer onNavigate={setCurrentPage} />
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
