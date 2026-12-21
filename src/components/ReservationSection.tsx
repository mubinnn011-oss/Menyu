import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Phone, Users } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';
import type { ReservationRecord } from '../types/restaurant';
import {
  formatOrderNumber,
  formatUzbekDate,
  getTodayISO,
  isValidUzbekPhone,
} from '../utils/format';

const TIME_SLOTS = [
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
  '22:00',
];

const GUEST_OPTIONS = [
  '1 nafar',
  '2 nafar',
  '3 nafar',
  '4 nafar',
  '5 nafar',
  '6 nafar',
  '8 nafar',
  '10 nafar',
  '12 nafar',
  '15+ nafar (Banket)',
];

export function ReservationSection() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [date, setDate] = useState(getTodayISO());
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState('4 nafar');
  const [hall, setHall] = useState(RESTAURANT_CONFIG.halls[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<ReservationRecord | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError("Iltimos, to'liq ismingizni kiriting.");
      return;
    }
    if (!isValidUzbekPhone(phone)) {
      setError("Iltimos, to'g'ri telefon raqamini kiriting (masalan, +998 90 123 45 67).");
      return;
    }
    if (!date) {
      setError("Iltimos, tashrif sanasini tanlang.");
      return;
    }

    const record: ReservationRecord = {
      code: formatOrderNumber('BR'),
      fullName: fullName.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      hall,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const existingRaw = localStorage.getItem('sd_reservations');
      const existing: ReservationRecord[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(
        'sd_reservations',
        JSON.stringify([record, ...existing].slice(0, 10)),
      );
    } catch {
      // localStorage mavjud bo'lmasa ham forma tasdiqlanadi
    }

    setConfirmation(record);
  };

  const resetForm = () => {
    setConfirmation(null);
    setFullName('');
    setPhone('+998 ');
    setNotes('');
    setError('');
  };

  return (
    <section
      id="joy-band-qilish"
      className="border-t border-[#E4DFD5] bg-[#F3F0EA] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[13px] font-medium text-[#8E6015]">
                Stol band qilish
              </p>
              <h2 className="mt-3 font-display text-balance text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.12] text-[#121417]">
                O'zingizga qulay vaqtga joy ajrating
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#504D47]">
                Kechki oilaviy uchrashuv yoki do'stlar davrasi uchun oldindan stol
                band qiling. Katta guruhlar va banketlar uchun alohida shinam VIP
                xonalarimiz mavjud.
              </p>
            </div>

            <div className="mt-10 space-y-5 border-t border-[#DBD4C6] pt-8 text-[14px]">
              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#8E6015]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#121417]">Ish vaqti</p>
                  <p className="text-[#5C5850]">{RESTAURANT_CONFIG.workingHours}</p>
                  <p className="text-[#6B675F]">{RESTAURANT_CONFIG.kitchenHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Users className="mt-0.5 h-5 w-5 shrink-0 text-[#8E6015]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#121417]">Zallar va xonalar</p>
                  <p className="text-[#5C5850]">
                    1 kishidan 30 kishigacha bo'lgan davralar uchun qulay joylashuv.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#8E6015]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#121417]">Tezkor bog'lanish</p>
                  <a
                    href={`tel:${RESTAURANT_CONFIG.phones[0].replace(/\s/g, '')}`}
                    className="tabular-nums text-[#5C5850] transition-colors hover:text-[#121417]"
                  >
                    {RESTAURANT_CONFIG.phones[0]}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full border border-[#E0D9CC] bg-white p-6 sm:p-9">
              {confirmation ? (
                <div className="flex h-full flex-col justify-center py-4">
                  <div className="flex items-center gap-3 text-[#1F5E3B]">
                    <CheckCircle2 className="h-7 w-7 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-3xl font-semibold text-[#121417]">
                      Stolingiz band qilindi
                    </h3>
                  </div>

                  <p className="mt-3 text-[15px] leading-relaxed text-[#504D47]">
                    Hurmatli <span className="font-semibold text-[#121417]">{confirmation.fullName}</span>,
                    sizni {RESTAURANT_CONFIG.name} restoranida kutib qolamiz.
                  </p>

                  <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#E4DFD5] py-6 text-[14px] sm:grid-cols-2">
                    <div>
                      <dt className="text-[12px] text-[#7A756B]">Bron kodi</dt>
                      <dd className="mt-0.5 font-semibold tabular-nums text-[#121417]">
                        #{confirmation.code}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[#7A756B]">Telefon raqami</dt>
                      <dd className="mt-0.5 font-medium tabular-nums text-[#121417]">
                        {confirmation.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[#7A756B]">Sana va vaqt</dt>
                      <dd className="mt-0.5 font-medium tabular-nums text-[#121417]">
                        {formatUzbekDate(confirmation.date)}, {confirmation.time}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[#7A756B]">Mehmonlar soni</dt>
                      <dd className="mt-0.5 font-medium text-[#121417]">
                        {confirmation.guests}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-[12px] text-[#7A756B]">Tanlangan zal</dt>
                      <dd className="mt-0.5 font-medium text-[#121417]">
                        {confirmation.hall}
                      </dd>
                    </div>
                    {confirmation.notes && (
                      <div className="sm:col-span-2">
                        <dt className="text-[12px] text-[#7A756B]">Maxsus istaklar</dt>
                        <dd className="mt-0.5 text-[#3C3A35]">{confirmation.notes}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex h-11 items-center rounded-sm bg-[#121417] px-6 text-[13px] font-semibold text-[#FAF9F6] transition-colors hover:bg-[#2A2D33] cursor-pointer"
                    >
                      Yana stol band qilish
                    </button>
                    <a
                      href="#menyu"
                      className="inline-flex h-11 items-center rounded-sm border border-[#DCD6CB] px-6 text-[13px] font-semibold text-[#181A1F] transition-colors hover:border-[#121417]"
                    >
                      Menyuni ko'rish
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-name"
                        className="block text-[13px] font-medium text-[#181A1F]"
                      >
                        To'liq ism *
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Dilshod Toshmatov"
                        className="mt-1.5 h-11 w-full rounded-sm border border-[#DCD6CB] bg-[#FAF9F6] px-3.5 text-[14px] text-[#181A1F] placeholder:text-[#8E897F] focus:border-[#C2882B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#C2882B]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block text-[13px] font-medium text-[#181A1F]"
                      >
                        Telefon raqami *
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+998 90 123 45 67"
                        className="mt-1.5 h-11 w-full rounded-sm border border-[#DCD6CB] bg-[#FAF9F6] px-3.5 text-[14px] tabular-nums text-[#181A1F] placeholder:text-[#8E897F] focus:border-[#C2882B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#C2882B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="block text-[13px] font-medium text-[#181A1F]"
                      >
                        Sana *
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        min={getTodayISO()}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-sm border border-[#DCD6CB] bg-[#FAF9F6] px-3 text-[14px] tabular-nums text-[#181A1F] focus:border-[#C2882B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#C2882B]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-time"
                        className="block text-[13px] font-medium text-[#181A1F]"
                      >
                        Vaqt *
                      </label>
                      <select
                        id="res-time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-sm border border-[#DCD6CB] bg-[#FAF9F6] px-3 text-[14px] tabular-nums text-[#181A1F] focus:border-[#C2882B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#C2882B]"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="res-guests"
                        className="block text-[13px] font-medium text-[#181A1F]"
                      >
                        Mehmonlar soni *
                      </label>
                      <select
                        id="res-guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-sm border border-[#DCD6CB] bg-[#FAF9F6] px-3 text-[14px] text-[#181A1F] focus:border-[#C2882B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#C2882B]"
                      >
                        {GUEST_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-hall"
                      className="block text-[13px] font-medium text-[#181A1F]"
                    >
                      Zal yoki xona turi
                    </label>
                    <select
                      id="res-hall"
                      value={hall}
                      onChange={(e) => setHall(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-sm border border-[#DCD6CB] bg-[#FAF9F6] px-3 text-[14px] text-[#181A1F] focus:border-[#C2882B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#C2882B]"
                    >
                      {RESTAURANT_CONFIG.halls.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-notes"
                      className="block text-[13px] font-medium text-[#181A1F]"
                    >
                      Maxsus istaklar (ixtiyoriy)
                    </label>
                    <textarea
                      id="res-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Bolalar o'rindig'i, tug'ilgan kun bezagi, deraza yonidagi stol..."
                      className="mt-1.5 w-full rounded-sm border border-[#DCD6CB] bg-[#FAF9F6] px-3.5 py-2.5 text-[14px] text-[#181A1F] placeholder:text-[#8E897F] focus:border-[#C2882B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#C2882B]"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-sm bg-[#F9EAEA] px-3.5 py-2.5 text-[13px] font-medium text-[#8E2A2A]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center rounded-sm bg-[#C2882B] px-6 text-[14px] font-semibold text-[#121417] transition-colors duration-150 hover:bg-[#D49A3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#121417] cursor-pointer"
                  >
                    Joy band qilish
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
