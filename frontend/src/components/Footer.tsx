import { Package, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import type { Category } from '../types/catalog';

interface FooterProps {
  categories: Category[];
  onSelectCategory: (categoryName: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Footer({ categories, onSelectCategory, onNavigateSection }: FooterProps) {
  return (
    <footer id="footer-contact" className="bg-[#0B1F3A] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#1D4ED8] text-white flex items-center justify-center">
                <Package className="w-5 h-5" />
              </div>
              <div className="leading-tight">
                <span className="block text-xl font-extrabold text-white">
                  Dealer<span className="text-blue-400">cart</span>
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  B2B Wholesale Platform
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Dealercart is a modern B2B wholesale dealer ordering platform connecting verified
              retailers and distributors with genuine brands at bulk MOQ pricing.
            </p>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold hover:bg-emerald-600/30 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp Support
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigateSection('categories')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  All Categories
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('brands')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Authorized Brands
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('deals')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Deals & Offers
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('popular-products')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Popular Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('e-catalogue')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Download E-Catalogue
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => {
                      onSelectCategory(cat.name);
                      onNavigateSection('popular-products');
                    }}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>
                  Plot 42, Industrial Trade Hub, Phase II, New Delhi 110020, India
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="mailto:orders@dealercart.example" className="hover:text-white transition-colors">
                  orders@dealercart.example
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-slate-500">
              Business Hours: Mon – Sat, 9:30 AM – 7:00 PM IST
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#071324]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Dealercart Wholesale Pvt. Ltd. All rights reserved.</p>
          <p>Demo Frontend · Local mock catalog data</p>
        </div>
      </div>
    </footer>
  );
}
