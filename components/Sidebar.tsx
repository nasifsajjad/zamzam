import React from 'react';
import { Category } from '../types';
import { ChevronRight } from 'lucide-react';

interface SidebarProps {
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
  isOpenMobile: boolean;
  closeMobile: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ selectedCategory, onSelectCategory, isOpenMobile, closeMobile }) => {
  const categories = Object.values(Category);

  const containerClasses = `
    fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out
    lg:relative lg:transform-none lg:w-64 lg:block
    ${isOpenMobile ? 'translate-x-0' : '-translate-x-full'}
  `;

  return (
    <>
      {/* Overlay for mobile */}
      {isOpenMobile && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={closeMobile}
        />
      )}

      <aside className={containerClasses}>
        <div className="p-5 border-b border-gray-100 bg-gray-50 lg:bg-white">
          <h2 className="font-bold text-brand-maroon text-lg">Categories</h2>
        </div>
        <nav className="p-2 space-y-1 h-full overflow-y-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                onSelectCategory(cat);
                closeMobile();
              }}
              className={`
                w-full text-left flex items-center justify-between px-4 py-3 rounded-md transition-colors text-sm font-medium
                ${selectedCategory === cat 
                  ? 'bg-brand-maroon text-white shadow-md' 
                  : 'text-gray-700 hover:bg-gray-100 hover:text-brand-maroon'
                }
              `}
            >
              <span>{cat}</span>
              {selectedCategory === cat && <ChevronRight className="w-4 h-4" />}
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;