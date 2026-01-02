import React from 'react';
import { Award, Clock, Truck, ShieldCheck, MapPin, Phone, Facebook, Instagram } from 'lucide-react';
import { BRANCHES } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t-4 border-brand-gold">
      
      {/* Trust Bar */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="flex flex-col items-center gap-2">
              <ShieldCheck className="w-8 h-8 text-brand-gold" />
              <span className="text-sm font-bold text-white uppercase">Hygienic Prep</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Award className="w-8 h-8 text-brand-gold" />
              <span className="text-sm font-bold text-white uppercase">Premium Quality</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Truck className="w-8 h-8 text-brand-gold" />
              <span className="text-sm font-bold text-white uppercase">Fast Delivery</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Clock className="w-8 h-8 text-brand-gold" />
              <span className="text-sm font-bold text-white uppercase">Fresh Daily</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* About */}
          <div>
            <h3 className="text-white text-lg font-bold uppercase mb-4 tracking-wider">About Zam Zam</h3>
            <p className="text-sm leading-relaxed text-gray-400 mb-6">
              Serving Bangladesh with the finest sweets and bakery items for over 20 years. 
              Our commitment to quality and tradition makes every bite a celebration.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-brand-gold transition-colors"><Facebook className="w-6 h-6"/></a>
              <a href="#" className="hover:text-brand-gold transition-colors"><Instagram className="w-6 h-6"/></a>
            </div>
          </div>

          {/* Branches (Compact List) */}
          <div className="md:col-span-2">
             <h3 className="text-white text-lg font-bold uppercase mb-4 tracking-wider">Our Locations</h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {BRANCHES.map(branch => (
                    <div key={branch.id} className="text-sm">
                        <h4 className="font-bold text-brand-gold flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {branch.name}
                        </h4>
                        <p className="text-gray-500 mt-1">{branch.address}</p>
                        <p className="text-gray-500 flex items-center gap-1 mt-1">
                            <Phone className="w-3 h-3" /> {branch.phone}
                        </p>
                    </div>
                ))}
             </div>
          </div>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="bg-black py-4 text-center text-xs text-gray-600">
        <p>&copy; {new Date().getFullYear()} Zam Zam Sweets & Bakery. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;