import React, { useState } from 'react';
import { Product } from '../types';
import { WHATSAPP_NUMBER } from '../constants';
import { MessageCircle, Info, ImageOff } from 'lucide-react';
import Button from './Button';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const [imageError, setImageError] = useState(false);

  const handleWhatsAppOrder = (e: React.MouseEvent) => {
    e.stopPropagation();
    const message = encodeURIComponent(`Hi Zam Zam Sweets, I'd like to order: ${product.name} (${product.price} BDT/${product.unit})`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <div 
      className="group bg-white border border-gray-200 rounded-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden"
    >
      <div 
        className="relative h-48 w-full bg-gray-50 cursor-pointer overflow-hidden flex items-center justify-center"
        onClick={() => onQuickView(product)}
      >
        {!imageError ? (
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            onError={() => setImageError(true)}
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-400 bg-gray-100 w-full h-full">
            <ImageOff className="w-8 h-8 mb-2" />
            <span className="text-xs">Image not available</span>
          </div>
        )}
        
        {/* Quick View Overlay on Hover */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[1px]">
             <Button 
                variant="secondary" 
                size="sm" 
                className="shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300"
             >
                <Info className="w-4 h-4 mr-1" /> Quick View
             </Button>
        </div>
      </div>

      <div className="p-3 flex flex-col flex-grow">
        <div className="flex-grow">
          <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-1">{product.category}</p>
          <h3 
            className="font-bold text-gray-900 leading-tight mb-2 cursor-pointer hover:text-brand-maroon line-clamp-2"
            onClick={() => onQuickView(product)}
          >
            {product.name}
          </h3>
        </div>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-lg font-bold text-brand-maroon">
            ৳{product.price} <span className="text-xs font-normal text-gray-500">/{product.unit}</span>
          </span>
        </div>

        <Button 
          variant="whatsapp" 
          className="w-full flex items-center justify-center gap-2"
          onClick={handleWhatsAppOrder}
        >
          <MessageCircle className="w-4 h-4" />
          <span>Order</span>
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;