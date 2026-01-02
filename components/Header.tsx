import React, { useState } from 'react';
import { Search, Menu, Phone, MapPin, X } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

interface HeaderProps {
  onMenuClick: () => void;
  onSearch: (query: string) => void;
  onOpenBranches: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick, onSearch, onOpenBranches }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <header className="sticky top-0 z-40 shadow-md">
      {/* Top Bar */}
      <div className="bg-brand-maroon text-white text-xs py-1.5 px-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Phone className="w-3 h-3" /> Order Hotline: {WHATSAPP_NUMBER}
            </span>
          </div>
          <button 
            onClick={onOpenBranches} 
            className="flex items-center gap-1 hover:text-brand-gold transition-colors font-semibold"
          >
            <MapPin className="w-3 h-3" /> 8 Branches Across Bangladesh
          </button>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center justify-between gap-4">
            
            {/* Mobile Menu & Logo */}
            <div className="flex items-center gap-3 md:gap-6">
              <button 
                className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded"
                onClick={onMenuClick}
              >
                <Menu className="w-6 h-6" />
              </button>
              
              <div className="flex flex-col cursor-pointer" onClick={() => window.location.reload()}>
                <h1 className="text-2xl md:text-3xl font-black text-brand-maroon tracking-tighter leading-none uppercase">
                  Zam Zam
                </h1>
                <span className="text-xs font-bold text-brand-gold tracking-widest uppercase">Sweets & Bakery</span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-xl mx-auto hidden md:block">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="Search for sweets, cakes, snacks..."
                  className="w-full pl-4 pr-10 py-2.5 bg-gray-50 border border-gray-300 rounded focus:outline-none focus:border-brand-maroon focus:ring-1 focus:ring-brand-maroon transition-all placeholder-gray-400 text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button 
                  type="submit"
                  className="absolute right-0 top-0 h-full px-3 text-gray-500 hover:text-brand-maroon"
                >
                  <Search className="w-5 h-5" />
                </button>
              </form>
            </div>

            {/* Mobile Search Icon (only visible on mobile) */}
            <button className="md:hidden p-2 text-gray-600">
               <Search className="w-6 h-6" />
            </button>

            {/* Right Side Actions (Desktop) */}
            <div className="hidden md:flex items-center gap-3">
               <a 
                 href={`https://wa.me/${WHATSAPP_NUMBER}`} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="flex flex-col items-end leading-tight group"
               >
                 <span className="text-xs text-gray-500">Need Help?</span>
                 <span className="font-bold text-brand-maroon group-hover:text-red-700 transition-colors">Chat on WhatsApp</span>
               </a>
            </div>
          </div>
          
          {/* Mobile Search Bar (Expanded) - Simplified for this layout: usually would toggle, but let's keep it clean */}
          <div className="md:hidden mt-3">
            <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-3 pr-10 py-2 bg-gray-50 border border-gray-300 rounded text-sm focus:outline-none focus:border-brand-maroon"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="absolute right-0 top-0 h-full px-3 text-gray-500">
                  <Search className="w-4 h-4" />
                </button>
              </form>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;