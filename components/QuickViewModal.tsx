import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { WHATSAPP_NUMBER } from '../constants';
import { X, MessageCircle, ImageOff } from 'lucide-react';
import Button from './Button';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, isOpen, onClose }) => {
  const [imageError, setImageError] = useState(false);

  // Reset error state when product changes
  useEffect(() => {
    if (isOpen) setImageError(false);
  }, [product, isOpen]);

  if (!isOpen || !product) return null;

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(`Hi Zam Zam Sweets, I'd like to order: ${product.name} (${product.price} BDT/${product.unit})`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={handleOverlayClick}
    >
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto relative shadow-2xl animate-fade-in">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10 p-1 bg-white/50 rounded-full"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex flex-col md:flex-row">
          {/* Image Section */}
          <div className="md:w-1/2 h-64 md:h-auto bg-gray-100 flex items-center justify-center">
            {!imageError ? (
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                  onError={() => setImageError(true)}
                  referrerPolicy="no-referrer"
                />
            ) : (
                <div className="flex flex-col items-center justify-center text-gray-400 w-full h-full bg-gray-200">
                    <ImageOff className="w-12 h-12 mb-3" />
                    <span className="text-sm font-medium">Image not available</span>
                </div>
            )}
          </div>

          {/* Details Section */}
          <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between">
            <div>
                <span className="inline-block px-2 py-1 text-xs font-bold text-brand-maroon bg-red-100 rounded mb-3">
                    {product.category}
                </span>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h2>
                <div className="text-3xl font-bold text-brand-maroon mb-4">
                    ৳{product.price} <span className="text-sm font-normal text-gray-500">/ {product.unit}</span>
                </div>
                
                {product.description && (
                    <div className="mb-6">
                        <h4 className="text-sm font-bold text-gray-900 uppercase mb-1">Description</h4>
                        <p className="text-gray-600 leading-relaxed text-sm">
                            {product.description}
                        </p>
                    </div>
                )}

                <div className="space-y-2 mb-6 text-sm text-gray-600">
                    <p className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        In Stock & Ready Fresh
                    </p>
                    <p className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-brand-gold"></span>
                        Hygienic Preparation
                    </p>
                </div>
            </div>

            <div className="space-y-3">
                <Button 
                    variant="whatsapp" 
                    size="lg" 
                    className="w-full gap-2 justify-center"
                    onClick={handleWhatsAppOrder}
                >
                    <MessageCircle className="w-5 h-5" />
                    Order via WhatsApp
                </Button>
                <div className="text-center">
                    <p className="text-xs text-gray-400 mt-2">No checkout required. Direct conversation.</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;