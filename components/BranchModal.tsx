import React from 'react';
import { BRANCHES } from '../constants';
import { X, MapPin, Phone } from 'lucide-react';

interface BranchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BranchModal: React.FC<BranchModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-lg w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl animate-fade-in">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-brand-maroon text-white rounded-t-lg">
          <div>
            <h2 className="text-2xl font-bold">Our Branches</h2>
            <p className="text-brand-gold text-sm">Visit us at 8 locations across Bangladesh</p>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* List */}
        <div className="overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50">
          {BRANCHES.map((branch) => (
            <div key={branch.id} className="bg-white p-5 rounded border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-brand-maroon mb-2 flex items-center gap-2">
                <MapPin className="w-5 h-5" /> {branch.name}
              </h3>
              <p className="text-gray-600 text-sm mb-3 pl-7 leading-relaxed">{branch.address}</p>
              <div className="pl-7">
                <a href={`tel:${branch.phone}`} className="inline-flex items-center text-sm font-semibold text-gray-800 bg-gray-100 px-3 py-1.5 rounded hover:bg-brand-gold hover:text-brand-maroon transition-colors">
                    <Phone className="w-3 h-3 mr-2" />
                    {branch.phone}
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <div className="p-4 border-t border-gray-200 bg-white text-center rounded-b-lg">
            <p className="text-sm text-gray-500">Open daily from 8:00 AM - 10:00 PM</p>
        </div>
      </div>
    </div>
  );
};

export default BranchModal;