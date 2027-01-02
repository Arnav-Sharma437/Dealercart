import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle } from 'lucide-react';
import type { CartItem } from '../types/catalog';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.unitPrice * item.quantity, 0);
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);

  const whatsappSummary = encodeURIComponent(
    `Hello Dealercart, I'd like to place a wholesale order:\n` +
      items
        .map(
          (i) =>
            `- ${i.product.name} (${i.product.sku}) x ${i.quantity} = $${(
              i.product.unitPrice * i.quantity
            ).toFixed(2)}`
        )
        .join('\n') +
      `\nTotal Units: ${totalUnits}\nEstimated Total: $${subtotal.toFixed(2)}`
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-[#0B1F3A]/50 backdrop-blur-[1px]"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-[#0B1F3A] text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-blue-300" />
            <div>
              <h2 className="text-base font-bold leading-tight">Wholesale Order Cart</h2>
              <p className="text-xs text-slate-300">
                {items.length} SKU{items.length !== 1 ? 's' : ''} · {totalUnits} total units
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7 text-slate-400" />
              </div>
              <h3 className="text-base font-bold text-[#0B1F3A]">Your cart is empty</h3>
              <p className="text-sm text-slate-500 mt-1 max-w-xs">
                Browse our wholesale catalogue and add products meeting their MOQ to build your bulk order.
              </p>
              <button
                onClick={onClose}
                className="mt-5 px-5 py-2.5 bg-[#1D4ED8] text-white text-sm font-semibold rounded-lg hover:bg-[#1E40AF] transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50/50"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 rounded-lg object-cover border border-slate-200 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold uppercase text-[#1D4ED8]">
                        {product.brand}
                      </p>
                      <h4 className="text-xs font-bold text-[#0B1F3A] line-clamp-2">
                        {product.name}
                      </h4>
                    </div>
                    <button
                      onClick={() => onRemoveItem(product.id)}
                      className="text-slate-400 hover:text-red-600 p-1 cursor-pointer"
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                    SKU: {product.sku} · MOQ: {product.moq}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="inline-flex items-center border border-slate-300 rounded-md bg-white overflow-hidden">
                      <button
                        onClick={() => onUpdateQty(product.id, Math.max(product.moq, quantity - 1))}
                        disabled={quantity <= product.moq}
                        className="p-1 text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-[#0B1F3A]">{quantity}</span>
                      <button
                        onClick={() => onUpdateQty(product.id, quantity + 1)}
                        className="p-1 text-slate-600 hover:bg-slate-100 cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-sm font-extrabold text-[#0B1F3A]">
                      ${(product.unitPrice * quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-white space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600 font-medium">Estimated Subtotal</span>
              <span className="text-lg font-extrabold text-[#0B1F3A]">${subtotal.toFixed(2)}</span>
            </div>
            <p className="text-[11px] text-slate-500">
              Final GST invoice, freight, and tier discounts will be confirmed on order submission.
            </p>
            <div className="grid grid-cols-1 gap-2">
              <a
                href={`https://wa.me/919876543210?text=${whatsappSummary}`}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Send Order on WhatsApp
              </a>
              <button
                onClick={() => {
                  alert('Demo mode: Wholesale order request submitted! (No backend connected.)');
                  onClearCart();
                  onClose();
                }}
                className="w-full py-2.5 bg-[#0B1F3A] hover:bg-[#1D4ED8] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Submit Wholesale Order Request
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
