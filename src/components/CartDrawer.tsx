import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';
import type {
  CartItem,
  FulfillmentType,
  OrderRecord,
} from '../types/restaurant';
import {
  formatOrderNumber,
  formatUZS,
  isValidUzbekPhone,
} from '../utils/format';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [fulfillment, setFulfillment] = useState<FulfillmentType>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const subtotal = cart.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0,
  );
  const qualifiesFreeDelivery = subtotal >= RESTAURANT_CONFIG.freeDeliveryThreshold;
  const deliveryFee =
    fulfillment === 'delivery' && subtotal > 0 && !qualifiesFreeDelivery
      ? RESTAURANT_CONFIG.deliveryFee
      : 0;
  const total = subtotal + deliveryFee;
  const amountLeftForFree = Math.max(
    0,
    RESTAURANT_CONFIG.freeDeliveryThreshold - subtotal,
  );

  const handleClose = () => {
    if (confirmedOrder) {
      setConfirmedOrder(null);
    }
    setError('');
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (cart.length === 0) {
      setError("Buyurtma berish uchun avval savatga taom qo'shing.");
      return;
    }
    if (customerName.trim().length < 2) {
      setError("Iltimos, ismingizni kiriting.");
      return;
    }
    if (!isValidUzbekPhone(phone)) {
      setError("Iltimos, to'g'ri telefon raqamini kiriting (masalan, +998 90 123 45 67).");
      return;
    }
    if (fulfillment === 'delivery' && address.trim().length < 5) {
      setError("Iltimos, yetkazib berish manzilini to'liq kiriting.");
      return;
    }

    const order: OrderRecord = {
      orderNumber: formatOrderNumber('SD'),
      createdAt: new Date().toLocaleTimeString('uz-UZ', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      customerName: customerName.trim(),
      phone: phone.trim(),
      fulfillment,
      address:
        fulfillment === 'delivery'
          ? address.trim()
          : RESTAURANT_CONFIG.address,
      note: note.trim(),
      items: cart.map((entry) => ({ ...entry })),
      subtotal,
      deliveryFee,
      total,
    };

    setConfirmedOrder(order);
    onClearCart();
    setCustomerName('');
    setPhone('+998 ');
    setAddress('');
    setNote('');
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#121417]/60 backdrop-blur-xs transition-opacity"
        onClick={handleClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-[460px] flex-col bg-[#FAF9F6] text-[#181A1F] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E4DFD5] bg-white px-6 py-4">
          <div>
            <h2
              id="cart-drawer-title"
              className="font-display text-2xl font-semibold text-[#121417]"
            >
              {confirmedOrder ? 'Buyurtma tasdiqlandi' : 'Sizning savatingiz'}
            </h2>
            {!confirmedOrder && (
              <p className="text-[12px] text-[#6B675F] tabular-nums">
                {cart.reduce((s, e) => s + e.quantity, 0)} ta mahsulot
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Savatni yopish"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#504D47] transition-colors hover:bg-[#F3F0EA] hover:text-[#121417] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2882B] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedOrder ? (
            <div className="py-4">
              <div className="flex items-center gap-3 text-[#1F5E3B]">
                <CheckCircle2 className="h-7 w-7 shrink-0" aria-hidden="true" />
                <p className="text-[15px] font-semibold">
                  Buyurtmangiz muvaffaqiyatli qabul qilindi
                </p>
              </div>

              <p className="mt-3 text-[14px] leading-relaxed text-[#504D47]">
                Rahmat, <span className="font-semibold text-[#121417]">{confirmedOrder.customerName}</span>!
                Tez orada operatorimiz telefon raqamingiz orqali buyurtmani tasdiqlaydi.
              </p>

              <dl className="mt-6 space-y-3 border-y border-[#E4DFD5] py-5 text-[14px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6B675F]">Buyurtma raqami</dt>
                  <dd className="font-semibold tabular-nums text-[#121417]">
                    #{confirmedOrder.orderNumber}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6B675F]">Qabul qilish usuli</dt>
                  <dd className="font-medium text-[#121417]">
                    {confirmedOrder.fulfillment === 'delivery'
                      ? 'Yetkazib berish'
                      : 'Olib ketish'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6B675F]">Taxminiy vaqt</dt>
                  <dd className="font-medium text-[#121417]">
                    {confirmedOrder.fulfillment === 'delivery'
                      ? RESTAURANT_CONFIG.estimatedDeliveryTime
                      : RESTAURANT_CONFIG.estimatedPickupTime}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#6B675F]">Telefon</dt>
                  <dd className="tabular-nums text-[#121417]">{confirmedOrder.phone}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="shrink-0 text-[#6B675F]">
                    {confirmedOrder.fulfillment === 'delivery' ? 'Manzil' : 'Filial'}
                  </dt>
                  <dd className="text-right text-[#121417]">{confirmedOrder.address}</dd>
                </div>
              </dl>

              <div className="mt-5">
                <h3 className="text-[13px] font-semibold text-[#121417]">
                  Tanlangan taomlar
                </h3>
                <ul className="mt-3 divide-y divide-[#ECE7DD] text-[13px]">
                  {confirmedOrder.items.map(({ item, quantity }) => (
                    <li key={item.id} className="flex justify-between gap-3 py-2">
                      <span className="text-[#3C3A35]">
                        {item.name} × {quantity}
                      </span>
                      <span className="shrink-0 tabular-nums font-medium text-[#121417]">
                        {formatUZS(item.price * quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex justify-between border-t border-[#DCD6CB] pt-3 text-[15px] font-semibold text-[#121417]">
                  <span>Jami to'lov</span>
                  <span className="tabular-nums">{formatUZS(confirmedOrder.total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="mt-7 inline-flex h-11 w-full items-center justify-center rounded-sm bg-[#121417] px-5 text-[14px] font-semibold text-[#FAF9F6] transition-colors hover:bg-[#2A2D33] cursor-pointer"
              >
                Menyuga qaytish
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-[#F3F0EA] text-[#8E6015]">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-4 font-display text-2xl font-semibold text-[#121417]">
                Savatingiz hozircha bo'sh
              </p>
              <p className="mt-2 max-w-xs text-[14px] text-[#6B675F]">
                Menyudan yoqtirgan taomlaringizni tanlab, osongina onlayn buyurtma bering.
              </p>
              <a
                href="#menyu"
                onClick={handleClose}
                className="mt-6 inline-flex h-10 items-center rounded-sm bg-[#121417] px-5 text-[13px] font-semibold text-[#FAF9F6] transition-colors hover:bg-[#2A2D33]"
              >
                Menyuni ko'rish
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-[#E4DFD5]">
                {cart.map(({ item, quantity }) => (
                  <li key={item.id} className="flex items-start justify-between gap-4 py-4 first:pt-0">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-[15px] leading-snug text-[#121417]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-[13px] tabular-nums text-[#6B675F]">
                        {formatUZS(item.price)}
                      </p>

                      <div className="mt-3 flex items-center gap-3">
                        <div className="inline-flex h-8 items-center rounded-sm border border-[#DCD6CB] bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`${item.name} miqdorini kamaytirish`}
                            className="inline-flex h-full w-8 items-center justify-center text-[#121417] hover:bg-[#F3F0EA] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[26px] text-center text-[13px] font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`${item.name} miqdorini oshirish`}
                            className="inline-flex h-full w-8 items-center justify-center text-[#121417] hover:bg-[#F3F0EA] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`${item.name} ni o'chirish`}
                          className="inline-flex items-center gap-1 text-[12px] text-[#8E3B3B] transition-colors hover:text-[#662424] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>O'chirish</span>
                        </button>
                      </div>
                    </div>

                    <p className="shrink-0 text-[14px] font-semibold tabular-nums text-[#121417]">
                      {formatUZS(item.price * quantity)}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="border-t border-[#E4DFD5] pt-5">
                <div className="grid grid-cols-2 gap-1 rounded-sm bg-[#EFECE4] p-1">
                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`h-9 rounded-sm text-[13px] font-semibold transition-colors cursor-pointer ${
                      fulfillment === 'delivery'
                        ? 'bg-white text-[#121417] shadow-xs'
                        : 'text-[#5C5850] hover:text-[#121417]'
                    }`}
                  >
                    Yetkazib berish
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`h-9 rounded-sm text-[13px] font-semibold transition-colors cursor-pointer ${
                      fulfillment === 'pickup'
                        ? 'bg-white text-[#121417] shadow-xs'
                        : 'text-[#5C5850] hover:text-[#121417]'
                    }`}
                  >
                    Olib ketish
                  </button>
                </div>

                {fulfillment === 'delivery' && (
                  <p className="mt-2.5 text-[12px] text-[#5C5850]">
                    {qualifiesFreeDelivery
                      ? "Buyurtmangiz 200 000 so'mdan oshdi — yetkazib berish bepul."
                      : `Yana ${formatUZS(amountLeftForFree)} qo'shsangiz, yetkazib berish bepul bo'ladi.`}
                  </p>
                )}

                <form id="cart-checkout-form" onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="order-name"
                      className="block text-[13px] font-medium text-[#181A1F]"
                    >
                      Ismingiz *
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Masalan, Jasur Karimov"
                      className="mt-1.5 h-10 w-full rounded-sm border border-[#DCD6CB] bg-white px-3 text-[14px] text-[#181A1F] placeholder:text-[#8E897F] focus:border-[#C2882B] focus:outline-none focus:ring-1 focus:ring-[#C2882B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-phone"
                      className="block text-[13px] font-medium text-[#181A1F]"
                    >
                      Telefon raqami *
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+998 90 123 45 67"
                      className="mt-1.5 h-10 w-full rounded-sm border border-[#DCD6CB] bg-white px-3 text-[14px] tabular-nums text-[#181A1F] placeholder:text-[#8E897F] focus:border-[#C2882B] focus:outline-none focus:ring-1 focus:ring-[#C2882B]"
                    />
                  </div>

                  {fulfillment === 'delivery' && (
                    <div>
                      <label
                        htmlFor="order-address"
                        className="block text-[13px] font-medium text-[#181A1F]"
                      >
                        Yetkazib berish manzili *
                      </label>
                      <input
                        id="order-address"
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Ko'cha, uy va xonadon raqami"
                        className="mt-1.5 h-10 w-full rounded-sm border border-[#DCD6CB] bg-white px-3 text-[14px] text-[#181A1F] placeholder:text-[#8E897F] focus:border-[#C2882B] focus:outline-none focus:ring-1 focus:ring-[#C2882B]"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="order-note"
                      className="block text-[13px] font-medium text-[#181A1F]"
                    >
                      Izoh (ixtiyoriy)
                    </label>
                    <textarea
                      id="order-note"
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Masalan: piyozsiz, qo'shimcha salfetka yoki eshik kodi"
                      className="mt-1.5 w-full rounded-sm border border-[#DCD6CB] bg-white px-3 py-2 text-[14px] text-[#181A1F] placeholder:text-[#8E897F] focus:border-[#C2882B] focus:outline-none focus:ring-1 focus:ring-[#C2882B]"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-sm bg-[#F9EAEA] px-3 py-2 text-[13px] font-medium text-[#8E2A2A]"
                    >
                      {error}
                    </p>
                  )}
                </form>
              </div>
            </div>
          )}
        </div>

        {!confirmedOrder && cart.length > 0 && (
          <div className="border-t border-[#E4DFD5] bg-white px-6 py-4">
            <div className="space-y-1.5 text-[13px]">
              <div className="flex justify-between text-[#5C5850]">
                <span>Taomlar qiymati</span>
                <span className="tabular-nums">{formatUZS(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#5C5850]">
                <span>
                  {fulfillment === 'delivery' ? 'Yetkazib berish' : 'Olib ketish'}
                </span>
                <span className="tabular-nums">
                  {deliveryFee === 0 ? 'Bepul' : formatUZS(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#EEEAE1] pt-2 text-[16px] font-semibold text-[#121417]">
                <span>Jami</span>
                <span className="tabular-nums">{formatUZS(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="cart-checkout-form"
              className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-sm bg-[#C2882B] px-5 text-[14px] font-semibold text-[#121417] transition-colors duration-150 hover:bg-[#D49A3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121417] cursor-pointer"
            >
              Buyurtma berish · {formatUZS(total)}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
