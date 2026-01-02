import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ProductCard from './components/ProductCard';
import QuickViewModal from './components/QuickViewModal';
import Footer from './components/Footer';
import BranchModal from './components/BranchModal';
import { Category, Product } from './types';
import { PRODUCTS } from './constants';
import { ArrowRight, Star } from 'lucide-react';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>(Category.ALL);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [branchModalOpen, setBranchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    let prods = PRODUCTS;

    if (selectedCategory !== Category.ALL) {
      prods = prods.filter(p => p.category === selectedCategory);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      prods = prods.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q)
      );
    }

    return prods;
  }, [selectedCategory, searchQuery]);

  // Section Component Helper
  const ProductSection = ({ title, products, icon }: { title: string, products: Product[], icon?: React.ReactNode }) => {
    if (products.length === 0) return null;
    return (
      <div className="mb-10 animate-fade-in-up">
        <div className="flex items-center justify-between mb-4 pb-2 border-b-2 border-brand-maroon/10">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 flex items-center gap-2 uppercase tracking-tight">
            {icon}
            {title}
          </h2>
          {selectedCategory === Category.ALL && (
             <button 
                className="text-sm font-bold text-brand-maroon hover:text-brand-gold flex items-center gap-1 transition-colors"
                onClick={() => {
                    // Logic to find category of these items could be complex, 
                    // simpler to just letting user explore via sidebar
                }}
             >
                <span className="hidden sm:inline">Explore</span> <ArrowRight className="w-4 h-4" />
             </button>
          )}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onQuickView={setQuickViewProduct} 
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-brand-offwhite flex flex-col">
      <Header 
        onMenuClick={() => setMobileMenuOpen(true)} 
        onSearch={setSearchQuery}
        onOpenBranches={() => setBranchModalOpen(true)}
      />

      <div className="flex flex-grow container mx-auto px-4 py-6 gap-8">
        {/* Sidebar */}
        <Sidebar 
          selectedCategory={selectedCategory} 
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            setSearchQuery(''); // Clear search on category change
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          isOpenMobile={mobileMenuOpen}
          closeMobile={() => setMobileMenuOpen(false)}
        />

        {/* Main Feed */}
        <main className="flex-grow w-full lg:w-auto">
          {searchQuery ? (
            <ProductSection 
                title={`Search Results for "${searchQuery}"`} 
                products={filteredProducts} 
            />
          ) : selectedCategory !== Category.ALL ? (
            <ProductSection 
                title={selectedCategory} 
                products={filteredProducts} 
            />
          ) : (
            <>
              {/* Dashboard / Home View Modular Grids */}
              <ProductSection 
                title="Best Sellers" 
                products={PRODUCTS.filter(p => p.isBestSeller).slice(0, 8)} 
                icon={<Star className="w-6 h-6 text-brand-gold fill-current" />}
              />
              
              <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <ProductSection 
                        title="New Arrivals" 
                        products={PRODUCTS.filter(p => p.isNewArrival).slice(0, 4)} 
                    />
                  </div>
                  <div>
                    <ProductSection 
                        title="Bakery Fresh" 
                        products={PRODUCTS.filter(p => p.isBakeryFresh).slice(0, 4)} 
                    />
                  </div>
              </div>
              
              <div className="bg-brand-maroon text-white p-8 rounded-lg mb-10 text-center shadow-lg bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
                <h3 className="text-2xl font-bold mb-2">Need a Custom Cake?</h3>
                <p className="mb-4 text-white/80">We design cakes for weddings, birthdays, and corporate events.</p>
                <button 
                    onClick={() => window.open('https://wa.me/8801700000000?text=I need a custom cake quote', '_blank')}
                    className="bg-brand-gold text-brand-maroon font-bold px-6 py-2 rounded hover:bg-white transition-colors"
                >
                    Get a Quote on WhatsApp
                </button>
              </div>

              <ProductSection 
                title="Sweets & Desserts" 
                products={PRODUCTS.filter(p => p.category === Category.SWEETS_DRY || p.category === Category.SWEETS_SYRUP).slice(0, 4)} 
              />
            </>
          )}
        </main>
      </div>

      <Footer />

      {/* Modals */}
      <QuickViewModal 
        isOpen={!!quickViewProduct} 
        onClose={() => setQuickViewProduct(null)} 
        product={quickViewProduct} 
      />
      
      <BranchModal 
        isOpen={branchModalOpen} 
        onClose={() => setBranchModalOpen(false)} 
      />
    </div>
  );
};

export default App;