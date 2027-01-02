import { useState } from 'react';
import { Minus, Plus, ShoppingCart, Check } from 'lucide-react';
import type { Product } from '../types/catalog';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
  variant?: 'default' | 'deal';
}

export function ProductCard({ product, onAddToCart, variant = 'default' }: ProductCardProps) {
  const [quantity, setQuantity] = useState<number>(product.moq);
  const [added, setAdded] = useState(false);

  const handleDecrement = () => {
    setQuantity((prev) => Math.max(product.moq, prev - 1));
  };

  const handleIncrement = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div
      className={`group bg-white rounded-xl border ${
        variant === 'deal' ? 'border-blue-200 shadow-xs' : 'border-slate-200'
      } hover:border-[#1D4ED8]/50 hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden`}
    >
      {/* Image */}
      <div className="relative bg-slate-50 aspect-[4/3] overflow-hidden border-b border-slate-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
          {product.discountPercent && (
            <span className="px-2 py-0.5 rounded bg-amber-500 text-white text-[11px] font-bold tracking-wide">
              -{product.discountPercent}% OFF
            </span>
          )}
          {product.badge && (
            <span className="px-2 py-0.5 rounded bg-[#0B1F3A] text-white text-[11px] font-semibold">
              {product.badge}
            </span>
          )}
        </div>
        <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-white/95 border border-slate-200 text-[10px] font-semibold text-emerald-700">
          In Stock
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
            {product.brand}
          </span>
          <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
            MOQ: {product.moq} pcs
          </span>
        </div>

        <h3 className="text-sm font-bold text-[#0B1F3A] leading-snug line-clamp-2 min-h-[2.5rem]">
          {product.name}
        </h3>

        <div className="mt-2 space-y-0.5 text-[11px] text-slate-500 font-medium">
          <p>
            Model: <span className="text-slate-700 font-semibold">{product.modelNumber}</span>
          </p>
          <p>
            SKU: <span className="text-slate-700 font-mono">{product.sku}</span>
          </p>
        </div>

        {/* Price */}
        <div className="mt-3 pt-3 border-t border-slate-100 flex items-baseline gap-2">
          <span className="text-lg font-extrabold text-[#0B1F3A]">
            ${product.unitPrice.toFixed(2)}
          </span>
          <span className="text-[11px] text-slate-500">/ unit</span>
          {product.originalPrice && (
            <span className="text-xs text-slate-400 line-through ml-auto">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Quantity + Add to Cart */}
        <div className="mt-3 flex items-center gap-2">
          <div className="inline-flex items-center border border-slate-300 rounded-lg overflow-hidden bg-slate-50 shrink-0">
            <button
              type="button"
              onClick={handleDecrement}
              disabled={quantity <= product.moq}
              className="p-2 text-slate-600 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <input
              type="number"
              min={product.moq}
              value={quantity}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                if (!Number.isNaN(val)) {
                  setQuantity(Math.max(product.moq, val));
                }
              }}
              className="w-11 text-center text-xs font-bold text-[#0B1F3A] bg-white py-2 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              aria-label={`Quantity for ${product.name}`}
            />
            <button
              type="button"
              onClick={handleIncrement}
              className="p-2 text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              added
                ? 'bg-emerald-600 text-white'
                : 'bg-[#0B1F3A] hover:bg-[#1D4ED8] text-white'
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Added
              </>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
