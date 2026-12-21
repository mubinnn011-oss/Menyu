import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReservationSection } from './components/ReservationSection';
import type { CartItem, MenuItem } from './types/restaurant';

const CART_STORAGE_KEY = 'sd_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartItem =>
        typeof entry === 'object' &&
        entry !== null &&
        typeof (entry as CartItem).quantity === 'number' &&
        (entry as CartItem).quantity > 0 &&
        typeof (entry as CartItem).item === 'object' &&
        (entry as CartItem).item !== null &&
        typeof (entry as CartItem).item.id === 'string',
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // localStorage cheklangan bo'lsa ham ilova ishlayveradi
    }
  }, [cart]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  }, []);

  const handleAddToCart = useCallback(
    (item: MenuItem) => {
      setCart((prev) => {
        const existing = prev.find((entry) => entry.item.id === item.id);
        if (existing) {
          return prev.map((entry) =>
            entry.item.id === item.id
              ? { ...entry, quantity: entry.quantity + 1 }
              : entry,
          );
        }
        return [...prev, { item, quantity: 1 }];
      });
      showToast(`${item.name} savatga qo'shildi`);
    },
    [showToast],
  );

  const handleUpdateQuantity = useCallback((itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((itemId: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== itemId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart],
  );

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#181A1F]">
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        <Hero />
        <MenuSection
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
        />
        <AboutSection />
        <ReservationSection />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-sm bg-[#121417] px-4 py-3 text-[13px] font-medium text-[#FAF9F6] shadow-lg"
        >
          <Check className="h-4 w-4 shrink-0 text-[#D8A54D]" aria-hidden="true" />
          <span className="whitespace-nowrap">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="ml-1 border-l border-white/20 pl-3 font-semibold text-[#D8A54D] hover:text-[#FAF9F6] cursor-pointer whitespace-nowrap"
          >
            Savatni ochish
          </button>
        </div>
      )}
    </div>
  );
}
