import { ArrowDownRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/menuData';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';

export function Hero() {
  return (
    <section
      id="asosiy"
      className="relative flex min-h-[86vh] w-full flex-col justify-end overflow-hidden bg-[#121417] pt-[72px]"
    >
      <img
        src={HERO_IMAGE}
        alt="Samarqand Darvozasi dasturxonida Toshkent oshi, shashlik va issiq tandir non"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#121417] via-[#121417]/65 to-[#121417]/40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#121417]/90 via-[#121417]/45 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-12 pt-24 sm:px-8 sm:pb-16 lg:pb-20">
        <div className="max-w-2xl">
          <p className="mb-4 text-[13px] font-medium tracking-wide text-[#D8A54D]">
            {RESTAURANT_CONFIG.city} · {RESTAURANT_CONFIG.foundedYear}-yildan beri
          </p>

          <h1 className="font-display text-balance text-[clamp(2.65rem,5.4vw,4.6rem)] font-semibold leading-[1.06] tracking-tight text-[#FAF9F6]">
            {RESTAURANT_CONFIG.shortTagline}
          </h1>

          <p className="mt-5 max-w-xl text-[16px] leading-[1.7] text-[#E5E2DC] sm:text-[17px]">
            Saksovul cho'g'ida pishgan kaboblar, cho'yan qozonda damlangan Toshkent oshi va
            tanlangan Yevropa taomlari — qulay muhitda hamda issiq holda eshigingizgacha.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#menyu"
              className="inline-flex h-12 items-center gap-2 rounded-sm bg-[#C2882B] px-7 text-[14px] font-semibold text-[#121417] whitespace-nowrap transition-colors duration-150 hover:bg-[#D49A3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF9F6]"
            >
              <span>Menyuni ko'rish</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#joy-band-qilish"
              className="inline-flex h-12 items-center rounded-sm border border-[#FAF9F6]/35 bg-[#121417]/30 px-7 text-[14px] font-semibold text-[#FAF9F6] whitespace-nowrap backdrop-blur-xs transition-colors duration-150 hover:border-[#C2882B] hover:text-[#E5B869] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2882B]"
            >
              Stol band qilish
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-6 text-[13px] text-[#CFCAC2] sm:mt-16">
          <span>{RESTAURANT_CONFIG.workingHours}</span>
          <span aria-hidden="true" className="text-[#C2882B]">·</span>
          <span>Amir Temur shoh ko'chasi, 48-uy</span>
          <span aria-hidden="true" className="text-[#C2882B]">·</span>
          <a
            href={`tel:${RESTAURANT_CONFIG.phones[0].replace(/\s/g, '')}`}
            className="tabular-nums text-[#FAF9F6] transition-colors hover:text-[#D8A54D]"
          >
            {RESTAURANT_CONFIG.phones[0]}
          </a>
        </div>
      </div>
    </section>
  );
}
