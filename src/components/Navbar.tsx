import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#asosiy', label: 'Asosiy' },
  { href: '#menyu', label: 'Menyu' },
  { href: '#biz-haqimizda', label: 'Biz haqimizda' },
  { href: '#joy-band-qilish', label: 'Joy band qilish' },
  { href: '#aloqa', label: 'Aloqa' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#121417]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#121417]/80 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#asosiy"
          className="font-display text-2xl font-semibold tracking-tight text-[#FAF9F6] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2882B] rounded-sm"
        >
          {RESTAURANT_CONFIG.name}
        </a>

        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#E5E2DC]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#FAF9F6] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#C2882B] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2882B] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Savatni ochish, ${cartCount} ta mahsulot`}
            className="inline-flex h-10 items-center gap-2.5 rounded-sm bg-[#C2882B] px-4 text-[13px] font-semibold text-[#121417] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D49A3A] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF9F6] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Savat</span>
            <span
              className={`inline-flex min-w-[20px] items-center justify-center rounded-sm px-1 text-[12px] font-bold tabular-nums leading-5 ${
                cartCount > 0 ? 'bg-[#121417] text-[#FAF9F6]' : 'bg-[#121417]/15 text-[#121417]'
              }`}
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Menyuni yopish' : 'Navigatsiya menyusini ochish'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 text-[#FAF9F6] lg:hidden transition-colors hover:border-[#C2882B] hover:text-[#C2882B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2882B] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobil navigatsiya"
          className="border-t border-white/10 bg-[#121417] px-5 pb-6 pt-3 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3.5 text-[15px] font-medium text-[#E5E2DC] transition-colors hover:text-[#C2882B]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
