import React, { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';
import { mockData } from '../data/mock';

const Header = ({ onSearch, searchQuery, setSearchQuery }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    onSearch(e.target.value);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <img 
              src={mockData.profile.logo} 
              alt="Lokrogamer Logo" 
              className="w-8 h-8 rounded-full"
              onError={(e) => {
                e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%2300ff88'/%3E%3Ctext x='50%25' y='50%25' font-family='monospace' font-size='14' fill='black' text-anchor='middle' dy='0.35em'%3EL%3C/text%3E%3C/svg%3E";
              }}
            />
            <span className="text-xl font-bold text-white">Lokrogamer</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('hero')}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('partners')}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Partners
            </button>
            <button 
              onClick={() => scrollToSection('games')}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Games
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Contact
            </button>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search games & startups..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="bg-gray-900 border border-gray-700 rounded-full py-2 pl-10 pr-4 w-64 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-sm border-t border-gray-800">
            <div className="px-4 py-4 space-y-4">
              {/* Mobile Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search games & startups..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="bg-gray-900 border border-gray-700 rounded-full py-2 pl-10 pr-4 w-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              
              {/* Mobile Navigation */}
              <nav className="flex flex-col space-y-2">
                <button 
                  onClick={() => scrollToSection('hero')}
                  className="text-left py-2 text-gray-300 hover:text-white transition-colors"
                >
                  Home
                </button>
                <button 
                  onClick={() => scrollToSection('projects')}
                  className="text-left py-2 text-gray-300 hover:text-white transition-colors"
                >
                  Projects
                </button>
                <button 
                  onClick={() => scrollToSection('partners')}
                  className="text-left py-2 text-gray-300 hover:text-white transition-colors"
                >
                  Partners
                </button>
                <button 
                  onClick={() => scrollToSection('games')}
                  className="text-left py-2 text-gray-300 hover:text-white transition-colors"
                >
                  Games
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-left py-2 text-gray-300 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;