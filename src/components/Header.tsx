import { Phone, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <h1 className="text-xl sm:text-2xl font-bold text-blue-900">
              Snyder's <span className="text-orange-600">Plumbing & Excavating</span>
            </h1>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-900 transition">Services</button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-900 transition">About</button>
            <button onClick={() => scrollToSection('service-area')} className="text-gray-700 hover:text-blue-900 transition">Service Area</button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-900 transition">Contact</button>
          </nav>

          <div className="flex items-center space-x-4">
            <a href="tel:2486738700" className="hidden sm:flex items-center space-x-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition font-semibold">
              <Phone className="w-5 h-5" />
              <span>(248) 673-8700</span>
            </a>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-700"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200 mt-2 pt-4">
            <nav className="flex flex-col space-y-3">
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-900 transition text-left">Services</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-900 transition text-left">About</button>
              <button onClick={() => scrollToSection('service-area')} className="text-gray-700 hover:text-blue-900 transition text-left">Service Area</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-900 transition text-left">Contact</button>
              <a href="tel:2486738700" className="flex items-center space-x-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition font-semibold w-full justify-center sm:hidden">
                <Phone className="w-5 h-5" />
                <span>(248) 673-8700</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
