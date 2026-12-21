import { useMemo, useState } from 'react';
import { Minus, Plus, Search, UtensilsCrossed, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import type { CartItem, MenuCategoryId, MenuItem } from '../types/restaurant';
import { formatUZS } from '../utils/format';

interface MenuSectionProps {
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

function DishImage({ item }: { item: MenuItem }) {
  const [failed, setFailed] = useState(false);

  if (!item.image || failed) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-[#1A1D22] p-6 text-center text-[#CFCAC2]">
        <UtensilsCrossed className="mb-3 h-7 w-7 text-[#C2882B]" aria-hidden="true" />
        <span className="font-display text-xl text-[#FAF9F6]">{item.name}</span>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE5DC]">
      <img
        src={item.image}
        alt={item.name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}

function CartActionButton({
  item,
  quantity,
  onAdd,
  onUpdate,
  compact = false,
}: {
  item: MenuItem;
  quantity: number;
  onAdd: () => void;
  onUpdate: (delta: number) => void;
  compact?: boolean;
}) {
  if (quantity > 0) {
    return (
      <div
        className={`inline-flex items-center rounded-sm bg-[#121417] text-[#FAF9F6] ${
          compact ? 'h-9' : 'h-10'
        }`}
        role="group"
        aria-label={`${item.name} miqdori`}
      >
        <button
          type="button"
          onClick={() => onUpdate(-1)}
          aria-label="Miqdorni kamaytirish"
          className="inline-flex h-full w-9 items-center justify-center transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2882B] cursor-pointer"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="min-w-[26px] text-center text-[13px] font-semibold tabular-nums">
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => onUpdate(1)}
          aria-label="Miqdorni oshirish"
          className="inline-flex h-full w-9 items-center justify-center transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2882B] cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onAdd}
      className={`inline-flex items-center justify-center rounded-sm border border-[#181A1F] bg-transparent text-[13px] font-semibold text-[#181A1F] whitespace-nowrap transition-colors duration-150 hover:border-[#121417] hover:bg-[#121417] hover:text-[#FAF9F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2882B] cursor-pointer ${
        compact ? 'h-9 px-3.5' : 'h-10 px-4'
      }`}
    >
      Savatga qo'shish
    </button>
  );
}

export function MenuSection({
  cart,
  onAddToCart,
  onUpdateQuantity,
}: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId>('barchasi');
  const [searchQuery, setSearchQuery] = useState('');

  const cartQtyMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const entry of cart) {
      map.set(entry.item.id, entry.quantity);
    }
    return map;
  }, [cart]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat =
        selectedCategory === 'barchasi' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const photoItems = filteredItems.filter((item) => Boolean(item.image));
  const ledgerItems = filteredItems.filter((item) => !item.image);

  const resetFilters = () => {
    setSelectedCategory('barchasi');
    setSearchQuery('');
  };

  return (
    <section id="menyu" className="bg-[#FAF9F6] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-[13px] font-medium text-[#8E6015]">
              Oshxonamiz menyusi
            </p>
            <h2 className="mt-2 font-display text-balance text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] text-[#121417]">
              Tanlangan milliy va Yevropa taomlari
            </h2>
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B675F]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Taom nomi bo'yicha qidirish..."
              aria-label="Taom qidirish"
              className="h-11 w-full rounded-sm border border-[#DCD6CB] bg-white pl-10 pr-10 text-[14px] text-[#181A1F] placeholder:text-[#7D786E] transition-colors focus:border-[#C2882B] focus:outline-none focus:ring-1 focus:ring-[#C2882B]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Qidiruvni tozalash"
                className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-sm text-[#6B675F] hover:text-[#121417] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Taom kategoriyalari"
          className="mt-10 flex items-center gap-2 overflow-x-auto border-b border-[#E4DFD5] pb-3"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category.id)}
                className={`relative h-10 shrink-0 rounded-sm px-4 text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2882B] cursor-pointer ${
                  isActive
                    ? 'bg-[#121417] text-[#FAF9F6]'
                    : 'bg-transparent text-[#504D47] hover:bg-[#EFECE4] hover:text-[#121417]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {filteredItems.length === 0 ? (
          <div className="mt-14 border border-[#E4DFD5] bg-white px-6 py-16 text-center">
            <p className="font-display text-2xl font-semibold text-[#121417]">
              Bu so'rov bo'yicha taom topilmadi
            </p>
            <p className="mt-2 text-[14px] text-[#635F57]">
              Boshqa kalit so'z kiriting yoki barcha kategoriyalarni ko'ring.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex h-10 items-center rounded-sm bg-[#121417] px-5 text-[13px] font-semibold text-[#FAF9F6] transition-colors hover:bg-[#2A2D33] cursor-pointer"
            >
              Filterni tozalash
            </button>
          </div>
        ) : (
          <>
            {photoItems.length > 0 && (
              <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {photoItems.map((item) => {
                  const qty = cartQtyMap.get(item.id) ?? 0;
                  return (
                    <article
                      key={item.id}
                      className="group flex flex-col overflow-hidden border border-[#E4DFD5] bg-white transition-transform duration-200 ease-out hover:-translate-y-0.5"
                    >
                      <DishImage item={item} />

                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex items-center gap-2 text-[12px] text-[#7A756B]">
                          <span>{item.categoryLabel}</span>
                          {item.chefNote && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-[#8E6015]">{item.chefNote}</span>
                            </>
                          )}
                          {item.weight && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{item.weight}</span>
                            </>
                          )}
                        </div>

                        <h3 className="mt-2 font-display text-[26px] font-semibold leading-snug text-[#121417]">
                          {item.name}
                        </h3>

                        <p className="mt-2 flex-1 text-[14px] leading-[1.6] text-[#5C5850]">
                          {item.description}
                        </p>

                        <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#EEEAE1] pt-4">
                          <span className="text-[16px] font-semibold tabular-nums text-[#121417]">
                            {formatUZS(item.price)}
                          </span>

                          <CartActionButton
                            item={item}
                            quantity={qty}
                            onAdd={() => onAddToCart(item)}
                            onUpdate={(delta) => onUpdateQuantity(item.id, delta)}
                          />
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {ledgerItems.length > 0 && (
              <div className={photoItems.length > 0 ? 'mt-16' : 'mt-10'}>
                {photoItems.length > 0 && (
                  <div className="mb-6 flex items-baseline justify-between border-b border-[#DCD6CB] pb-3">
                    <h3 className="font-display text-2xl font-semibold text-[#121417]">
                      Qo'shimcha taomlar, ichimliklar va shirinliklar
                    </h3>
                    <span className="text-[13px] tabular-nums text-[#6B675F]">
                      {ledgerItems.length} xil taom
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-x-10 gap-y-0 md:grid-cols-2">
                  {ledgerItems.map((item) => {
                    const qty = cartQtyMap.get(item.id) ?? 0;
                    return (
                      <article
                        key={item.id}
                        className="flex flex-col justify-between gap-4 border-b border-[#E4DFD5] py-6 sm:flex-row sm:items-start"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#7A756B]">
                            <span>{item.categoryLabel}</span>
                            {item.chefNote && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-medium text-[#8E6015]">{item.chefNote}</span>
                              </>
                            )}
                            {item.weight && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums">{item.weight}</span>
                              </>
                            )}
                            {item.prepTime && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{item.prepTime}</span>
                              </>
                            )}
                          </div>

                          <h4 className="mt-1.5 font-display text-[23px] font-semibold leading-tight text-[#121417]">
                            {item.name}
                          </h4>

                          <p className="mt-1.5 text-[14px] leading-[1.6] text-[#5C5850]">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end sm:pt-1">
                          <span className="text-[15px] font-semibold tabular-nums text-[#121417] whitespace-nowrap">
                            {formatUZS(item.price)}
                          </span>

                          <CartActionButton
                            item={item}
                            quantity={qty}
                            compact
                            onAdd={() => onAddToCart(item)}
                            onUpdate={(delta) => onUpdateQuantity(item.id, delta)}
                          />
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
