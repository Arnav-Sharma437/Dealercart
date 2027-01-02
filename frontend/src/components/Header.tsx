import { useState, useRef, useEffect } from 'react';
import {
  Search,
  ShoppingCart,
  User,
  MessageCircle,
  Menu,
  X,
  ChevronDown,
  Package,
} from 'lucide-react';
import type { Category, Product } from '../types/catalog';

interface HeaderProps {
  categories: Category[];
  products: Product[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onSelectCategory: (categoryName: string) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenAccount: () => void;
  onAddToCart: (product: Product, qty: number) => void;
}

export function Header({
  categories,
  products,
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  onSelectCategory,
  onNavigateSection,
  onOpenAccount,
  onAddToCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = searchQuery.trim()
    ? products.filter((p) => {
        const q = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.modelNumber.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      })
    : [];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* 1. Announcement Bar */}
      <div className="bg-[#0B1F3A] text-white text-xs sm:text-[13px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
            <span>
              B2B Wholesale Portal — Pan-India bulk dispatch with verified GST billing & MOQ pricing
            </span>
          </div>
          <a
            href="https://wa.me/919876543210?text=Hello%20Dealercart%2C%20I%20need%20help%20with%20a%20wholesale%20order."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 font-semibold transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp Support: +91 98765 43210</span>
          </a>
        </div>
      </div>

      {/* 2. Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory('All');
              onSearchChange('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <div className="w-9 h-9 rounded-lg bg-[#0B1F3A] text-white flex items-center justify-center shadow-sm group-hover:bg-[#1D4ED8] transition-colors">
              <Package className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <span className="block text-xl font-extrabold tracking-tight text-[#0B1F3A]">
                Dealer<span className="text-[#1D4ED8]">cart</span>
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Wholesale B2B
              </span>
            </div>
          </a>

          {/* Search Bar (Desktop & Tablet) */}
          <div ref={searchRef} className="hidden md:block flex-1 max-w-2xl relative">
            <div className="relative">
              <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by product name, brand, model number, or SKU..."
                className="w-full pl-11 pr-10 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:border-[#1D4ED8] focus:ring-2 focus:ring-blue-100 transition-all text-[#0B1F3A] placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Instant Search Dropdown */}
            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50 max-h-96 overflow-y-auto">
                <div className="px-4 py-2 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>
                    {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for &ldquo;{searchQuery}&rdquo;
                  </span>
                  <button
                    onClick={() => {
                      setSearchFocused(false);
                      onNavigateSection('popular-products');
                    }}
                    className="text-[#1D4ED8] font-semibold hover:underline"
                  >
                    View all in catalog
                  </button>
                </div>
                {searchResults.length === 0 ? (
                  <div className="p-6 text-center text-sm text-slate-500">
                    No matching products found. Try searching for <span className="font-medium text-slate-700">Bosch</span>, <span className="font-medium text-slate-700">Anker</span>, or <span className="font-medium text-slate-700">SKU</span>.
                  </div>
                ) : (
                  <ul className="divide-y divide-slate-100">
                    {searchResults.slice(0, 6).map((item) => (
                      <li
                        key={item.id}
                        className="px-4 py-3 hover:bg-slate-50 flex items-center gap-3 transition-colors"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-11 h-11 rounded-md object-cover border border-slate-200 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-[#0B1F3A] truncate">{item.name}</p>
                          <p className="text-xs text-slate-500 truncate">
                            {item.brand} · Model: {item.modelNumber} · SKU: {item.sku} · MOQ: {item.moq}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-bold text-[#0B1F3A]">${item.unitPrice.toFixed(2)}</p>
                          <button
                            onClick={() => {
                              onAddToCart(item, item.moq);
                              setSearchFocused(false);
                            }}
                            className="text-[11px] font-semibold text-[#1D4ED8] hover:underline"
                          >
                            + Add MOQ ({item.moq})
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={onOpenAccount}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#0B1F3A] hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              <User className="w-4.5 h-4.5 text-slate-600" />
              <div className="text-left leading-none">
                <span className="block text-[10px] text-slate-500 font-normal">Dealer Portal</span>
                <span className="block text-xs font-semibold">Login / Account</span>
              </div>
            </button>

            <button
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-2 px-3.5 py-2.5 bg-[#0B1F3A] hover:bg-[#1D4ED8] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              aria-label="Open wholesale cart"
            >
              <ShoppingCart className="w-4.5 h-4.5" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-white text-[#0B1F3A] text-xs font-bold">
                {cartCount}
              </span>
            </button>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 text-[#0B1F3A] hover:bg-slate-100 rounded-lg"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="mt-3 md:hidden relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search products, model or SKU..."
            className="w-full pl-9 pr-9 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 3. Navigation Bar */}
      <nav className="hidden md:block border-t border-slate-200 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-1">
            {/* All Categories Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCatDropdownOpen(true)}
              onMouseLeave={() => setCatDropdownOpen(false)}
            >
              <button
                onClick={() => onNavigateSection('categories')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] transition-colors cursor-pointer"
              >
                <Menu className="w-4 h-4" />
                <span>All Categories</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {catDropdownOpen && (
                <div className="absolute left-0 top-full w-64 bg-white border border-slate-200 rounded-b-xl shadow-lg py-1.5 z-50">
                  <button
                    onClick={() => {
                      onSelectCategory('All');
                      setCatDropdownOpen(false);
                      onNavigateSection('popular-products');
                    }}
                    className="w-full text-left px-4 py-2 text-sm font-semibold text-[#1D4ED8] hover:bg-blue-50 transition-colors cursor-pointer"
                  >
                    All Products
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        onSelectCategory(cat.name);
                        setCatDropdownOpen(false);
                        onNavigateSection('popular-products');
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-[#0B1F3A] hover:bg-slate-50 hover:text-[#1D4ED8] flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span>{cat.name}</span>
                      <span className="text-xs text-slate-400">{cat.itemCount}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => onNavigateSection('brands')}
              className="px-4 py-2.5 text-sm font-medium text-[#0B1F3A] hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              Brands
            </button>
            <button
              onClick={() => onNavigateSection('deals')}
              className="px-4 py-2.5 text-sm font-medium text-[#0B1F3A] hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              Deals & Offers
            </button>
            <button
              onClick={() => onNavigateSection('e-catalogue')}
              className="px-4 py-2.5 text-sm font-medium text-[#0B1F3A] hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              E-Catalogue
            </button>
            <button
              onClick={() => onNavigateSection('footer-contact')}
              className="px-4 py-2.5 text-sm font-medium text-[#0B1F3A] hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </div>

          <div className="text-xs font-medium text-slate-500">
            Authorized Wholesale Distributor · 2,100+ Active SKUs
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          <button
            onClick={() => {
              onNavigateSection('categories');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left px-3 py-2 text-sm font-medium text-[#0B1F3A] hover:bg-slate-50 rounded-lg"
          >
            All Categories
          </button>
          <button
            onClick={() => {
              onNavigateSection('brands');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left px-3 py-2 text-sm font-medium text-[#0B1F3A] hover:bg-slate-50 rounded-lg"
          >
            Brands
          </button>
          <button
            onClick={() => {
              onNavigateSection('deals');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left px-3 py-2 text-sm font-medium text-[#0B1F3A] hover:bg-slate-50 rounded-lg"
          >
            Deals & Offers
          </button>
          <button
            onClick={() => {
              onNavigateSection('e-catalogue');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left px-3 py-2 text-sm font-medium text-[#0B1F3A] hover:bg-slate-50 rounded-lg"
          >
            E-Catalogue
          </button>
          <button
            onClick={() => {
              onNavigateSection('footer-contact');
              setMobileMenuOpen(false);
            }}
            className="block w-full text-left px-3 py-2 text-sm font-medium text-[#0B1F3A] hover:bg-slate-50 rounded-lg"
          >
            Contact Us
          </button>
          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                onOpenAccount();
                setMobileMenuOpen(false);
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-sm font-semibold text-[#0B1F3A] border border-slate-300 rounded-lg"
            >
              <User className="w-4 h-4" />
              Login / Dealer Account
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
