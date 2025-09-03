import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import lhaLogo from '@/assets/lha-logo.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Top Banner */}
      <div className="bg-[#18b169] text-black text-center py-2 px-4 font-medium text-sm md:text-base font-inter">
        🔥 Price increases in 24 hours! Join now for just $19
      </div>
      
      {/* Main Navbar */}
      <nav className="sticky top-0 z-50 bg-[#0e1624]/95 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <img 
                src={lhaLogo} 
                alt="Latino Hustlers Academy" 
                className="w-25 h-14"
              />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('what-is')}
                className="text-gray-300 hover:text-white transition-colors font-inter"
              >
                WHAT IS?
              </button>
              <button 
                onClick={() => scrollToSection('results')}
                className="text-gray-300 hover:text-white transition-colors font-inter"
              >
                RESULTS
              </button> 
              <button 
                onClick={() => scrollToSection('price')}
                className="text-gray-300 hover:text-white transition-colors font-inter"
              >
                PRICE
              </button>
              <a href="/pay.html">
                <Button
                  variant="default" 
                  className="bg-[#18b169] hover:bg-[#15a05b] text-white font-semibold font-inter">
                    JOIN NOW
                </Button>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-white/10">
              <div className="flex flex-col space-y-4">
                <button 
                  onClick={() => scrollToSection('what-is')}
                  className="text-gray-300 hover:text-white transition-colors text-left font-inter"
                >
                  WHAT is?
                </button>
                <button 
                  onClick={() => scrollToSection('results')}
                  className="text-gray-300 hover:text-white transition-colors text-left font-inter"
                >
                  RESULTS
                </button>
                <button 
                  onClick={() => scrollToSection('price')}
                  className="text-gray-300 hover:text-white transition-colors text-left font-inter"
                >
                  price
                </button>
                <Button 
                  variant="default" 
                  className="bg-[#18b169] hover:bg-[#15a05b] text-white font-semibold w-fit font-inter"
                >
                  JOIN NOW
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;