import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  ClipboardList,
  Download,
  Headphones,
  Layers,
  Tag,
  X,
  User,
} from 'lucide-react';
import { BRANDS, CATEGORIES, PRODUCTS } from './data/mockData';
import type { CartItem, Product } from './types/catalog';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleAddToCart = (product: Product, quantity: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`Added ${quantity} × ${product.name} to cart`);
  };

  const handleUpdateQty = (productId: string, qty: number) => {
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity: qty } : item))
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => setCart([]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const dealProducts = useMemo(() => PRODUCTS.filter((p) => p.isDeal), []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesBrand = selectedBrand === 'All' || p.brand === selectedBrand;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.modelNumber.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesBrand && matchesSearch;
    });
  }, [selectedCategory, selectedBrand, searchQuery]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategory = (categoryName: string) => {
    setSelectedCategory(categoryName);
    setSelectedBrand('All');
  };

  const handleSelectBrand = (brandName: string) => {
    setSelectedBrand(brandName);
    setSelectedCategory('All');
    scrollToSection('popular-products');
  };

  const hasActiveFilter =
    selectedCategory !== 'All' || selectedBrand !== 'All' || searchQuery.trim().length > 0;

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#0B1F3A]">
      {/* 1. Announcement Bar, 2. Header, 3. Navigation */}
      <Header
        categories={CATEGORIES}
        products={PRODUCTS}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectCategory={handleSelectCategory}
        onNavigateSection={scrollToSection}
        onOpenAccount={() => setIsAccountOpen(true)}
        onAddToCart={handleAddToCart}
      />

      <main className="flex-1">
        {/* 4. Hero Banner */}
        <HeroBanner
          onExploreProducts={() => scrollToSection('popular-products')}
          onBrowseBrands={() => scrollToSection('brands')}
        />

        {/* 5. Shop by Categories */}
        <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                Wholesale Catalog
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-1">
                Shop by Categories
              </h2>
            </div>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedBrand('All');
                scrollToSection('popular-products');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] cursor-pointer"
            >
              View All Products <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.name;
              return (
                <button
                  key={category.id}
                  onClick={() => {
                    handleSelectCategory(category.name);
                    scrollToSection('popular-products');
                  }}
                  className={`group text-left rounded-xl border p-3 transition-all duration-200 cursor-pointer bg-white ${
                    isSelected
                      ? 'border-[#1D4ED8] ring-2 ring-blue-100 shadow-sm'
                      : 'border-slate-200 hover:border-[#1D4ED8]/50 hover:shadow-md'
                  }`}
                >
                  <div className="aspect-square rounded-lg overflow-hidden bg-slate-50 mb-3 border border-slate-100">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-sm font-bold text-[#0B1F3A] group-hover:text-[#1D4ED8] leading-tight">
                    {category.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-1">{category.itemCount} items</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* 6. Shop by Brands (12 brands) */}
        <section id="brands" className="bg-slate-50 border-y border-slate-200 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                  Authorized Partners
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-1">
                  Shop by Brands
                </h2>
              </div>
              <p className="text-sm text-slate-600">
                Select any brand to filter the wholesale product catalog.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
              {BRANDS.map((brand) => {
                const isActive = selectedBrand === brand.name;
                return (
                  <button
                    key={brand.id}
                    onClick={() => handleSelectBrand(brand.name)}
                    className={`group bg-white rounded-xl border px-4 py-4 flex flex-col items-center text-center transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'border-[#1D4ED8] ring-2 ring-blue-100 shadow-sm'
                        : 'border-slate-200 hover:border-[#1D4ED8]/50 hover:shadow-md'
                    }`}
                  >
                    <div
                      className="w-11 h-11 rounded-lg flex items-center justify-center text-white font-extrabold text-sm tracking-tight mb-2.5 shadow-xs"
                      style={{ backgroundColor: brand.accent }}
                    >
                      {brand.initials}
                    </div>
                    <span className="text-sm font-bold text-[#0B1F3A] group-hover:text-[#1D4ED8]">
                      {brand.name}
                    </span>
                    <span className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                      {brand.productCount} SKUs
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Deals & Offers */}
        <section id="deals" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
                <Tag className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
                  Limited-Time Wholesale Specials
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">
                  Deals & Offers
                </h2>
              </div>
            </div>
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full self-start sm:self-auto">
              Extra tier discounts apply on bulk orders
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {dealProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="deal"
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>

        {/* 8. Popular Products */}
        <section
          id="popular-products"
          className="bg-slate-50 border-t border-slate-200 py-14 scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                  Dealer Favorites
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-1">
                  Popular Products
                </h2>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {['All', ...CATEGORIES.map((c) => c.name)].map((catName) => (
                  <button
                    key={catName}
                    onClick={() => {
                      setSelectedCategory(catName);
                      if (catName === 'All') setSelectedBrand('All');
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      selectedCategory === catName && selectedBrand === 'All'
                        ? 'bg-[#0B1F3A] text-white'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-[#1D4ED8] hover:text-[#1D4ED8]'
                    }`}
                  >
                    {catName}
                  </button>
                ))}
              </div>
            </div>

            {hasActiveFilter && (
              <div className="mb-6 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-500 font-medium">
                  Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
                </span>
                {selectedCategory !== 'All' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-100 text-[#1D4ED8] font-semibold">
                    Category: {selectedCategory}
                  </span>
                )}
                {selectedBrand !== 'All' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-100 text-[#1D4ED8] font-semibold">
                    Brand: {selectedBrand}
                  </span>
                )}
                {searchQuery.trim() && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-100 text-[#1D4ED8] font-semibold">
                    Search: &ldquo;{searchQuery}&rdquo;
                  </span>
                )}
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedBrand('All');
                    setSearchQuery('');
                  }}
                  className="inline-flex items-center gap-1 text-red-600 hover:underline font-semibold ml-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear all
                </button>
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
                <p className="text-base font-bold text-[#0B1F3A]">No products match your filter</p>
                <p className="text-sm text-slate-500 mt-1">
                  Try clearing your search or selecting another category or brand.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedBrand('All');
                    setSearchQuery('');
                  }}
                  className="mt-4 px-5 py-2.5 bg-[#1D4ED8] text-white text-sm font-semibold rounded-lg hover:bg-[#1E40AF] cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 9. Why Dealercart */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
              Built for B2B Dealers
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mt-1">
              Why Dealercart
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Everything your business needs to discover, order, and replenish wholesale stock without friction.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Layers,
                title: 'Easy Bulk Ordering',
                desc: 'MOQ-aware quantity selectors and instant wholesale cart management built for fast repeat restocking.',
              },
              {
                icon: Award,
                title: 'Trusted Brands',
                desc: '100% authentic inventory sourced from authorized distributors across 12+ leading global and Indian brands.',
              },
              {
                icon: ClipboardList,
                title: 'Simple Order Management',
                desc: 'Organized SKUs, model numbers, and GST-ready order summaries shared directly in one click.',
              },
              {
                icon: Headphones,
                title: 'Dedicated Dealer Support',
                desc: 'Direct WhatsApp and phone assistance for bulk quotes, freight scheduling, and account onboarding.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-xl border border-slate-200 p-6 hover:border-[#1D4ED8]/40 hover:shadow-md transition-all"
                >
                  <div className="w-11 h-11 rounded-lg bg-blue-50 text-[#1D4ED8] flex items-center justify-center mb-4">
                    <Icon className="w-5.5 h-5.5" />
                  </div>
                  <h3 className="text-base font-bold text-[#0B1F3A]">{item.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 10. E-Catalogue Promotional Banner */}
        <section id="e-catalogue" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="rounded-2xl bg-gradient-to-r from-[#0B1F3A] via-[#132C52] to-[#1D4ED8] p-8 sm:p-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-lg">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-semibold tracking-wide text-blue-100">
                2027 Wholesale Edition · PDF Ready
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                Download Our Complete Digital E-Catalogue
              </h2>
              <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
                Access full SKU sheets, model specifications, MOQ tiers, and dealer price lists for
                all 6 categories in one convenient, offline-ready brochure.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                onClick={() =>
                  showToast('Demo mode: Dealercart 2027 E-Catalogue PDF download started!')
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-[#0B1F3A] hover:bg-blue-50 text-sm font-bold rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                <Download className="w-4.5 h-4.5" />
                Download E-Catalogue
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Complete Footer */}
      <Footer
        categories={CATEGORIES}
        onSelectCategory={handleSelectCategory}
        onNavigateSection={scrollToSection}
      />

      {/* Wholesale Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Demo Dealer Account Modal */}
      {isAccountOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-[#0B1F3A]/50 backdrop-blur-[1px]"
            onClick={() => setIsAccountOpen(false)}
          />
          <div className="relative bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6">
            <button
              onClick={() => setIsAccountOpen(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-700 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-11 h-11 rounded-lg bg-blue-50 text-[#1D4ED8] flex items-center justify-center mb-4">
              <User className="w-5.5 h-5.5" />
            </div>
            <h3 className="text-xl font-extrabold text-[#0B1F3A]">Dealer Portal Login</h3>
            <p className="text-sm text-slate-500 mt-1">
              Sign in to access saved carts, dealer pricing tiers, and order history. (Demo UI — no real authentication connected.)
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setIsAccountOpen(false);
                showToast('Demo mode: Signed in as Sample Authorized Dealer');
              }}
              className="mt-5 space-y-3.5"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Business Email / Dealer ID
                </label>
                <input
                  type="text"
                  required
                  placeholder="dealer@company.com"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-[#0B1F3A] hover:bg-[#1D4ED8] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Sign In to Portal
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0B1F3A] text-white px-4 py-3 rounded-xl shadow-xl border border-white/10 text-sm font-medium max-w-sm">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
