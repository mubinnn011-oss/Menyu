import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Instagram,
  MapPin,
  Send,
} from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(RESTAURANT_CONFIG.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="aloqa" className="bg-[#121417] text-[#E5E2DC]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <a
              href="#asosiy"
              className="font-display text-3xl font-semibold text-[#FAF9F6]"
            >
              {RESTAURANT_CONFIG.name}
            </a>
            <p className="mt-4 max-w-sm text-[14px] leading-[1.7] text-[#B5AFA4]">
              Toshkent markazidagi milliy va Yevropa taomlari restorani. Issiq
              yetkazib berish, qulay olib ketish va oilaviy banketlar.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={RESTAURANT_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#E5E2DC] transition-colors hover:border-[#C2882B] hover:text-[#D8A54D]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={RESTAURANT_CONFIG.socials.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#E5E2DC] transition-colors hover:border-[#C2882B] hover:text-[#D8A54D]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={RESTAURANT_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 px-3 items-center justify-center rounded-sm border border-white/15 text-[13px] font-medium text-[#E5E2DC] transition-colors hover:border-[#C2882B] hover:text-[#D8A54D]"
              >
                Facebook
              </a>
            </div>
          </div>

          <div className="space-y-4 text-[14px] lg:col-span-3">
            <h3 className="text-[13px] font-semibold text-[#D8A54D]">
              Aloqa va ish vaqti
            </h3>

            <div>
              <p className="font-medium text-[#FAF9F6]">Manzil</p>
              <p className="mt-1 leading-relaxed text-[#B5AFA4]">
                {RESTAURANT_CONFIG.address}
              </p>
              <button
                type="button"
                onClick={handleCopyAddress}
                className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#D8A54D] transition-colors hover:text-[#FAF9F6] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Manzil nusxalandi</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Manzilni nusxalash</span>
                  </>
                )}
              </button>
            </div>

            <div>
              <p className="font-medium text-[#FAF9F6]">Telefon</p>
              <div className="mt-1 flex flex-col gap-1 tabular-nums text-[#B5AFA4]">
                {RESTAURANT_CONFIG.phones.map((ph) => (
                  <a
                    key={ph}
                    href={`tel:${ph.replace(/\s/g, '')}`}
                    className="w-fit transition-colors hover:text-[#FAF9F6]"
                  >
                    {ph}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="font-medium text-[#FAF9F6]">Ish vaqti</p>
              <p className="mt-1 text-[#B5AFA4]">{RESTAURANT_CONFIG.workingHours}</p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden border border-white/12 bg-[#1A1D22]">
              <svg
                viewBox="0 0 560 250"
                className="h-[220px] w-full sm:h-[240px]"
                role="img"
                aria-label="Samarqand Darvozasi joylashuv xaritasi"
              >
                <rect width="560" height="250" fill="#181B20" />
                <g stroke="#262B33" strokeWidth="1">
                  <line x1="0" y1="50" x2="560" y2="50" />
                  <line x1="0" y1="100" x2="560" y2="100" />
                  <line x1="0" y1="150" x2="560" y2="150" />
                  <line x1="0" y1="200" x2="560" y2="200" />
                  <line x1="90" y1="0" x2="90" y2="250" />
                  <line x1="180" y1="0" x2="180" y2="250" />
                  <line x1="270" y1="0" x2="270" y2="250" />
                  <line x1="360" y1="0" x2="360" y2="250" />
                  <line x1="450" y1="0" x2="450" y2="250" />
                </g>

                <path
                  d="M0 165 L560 112"
                  stroke="#363C46"
                  strokeWidth="12"
                  fill="none"
                />
                <path
                  d="M250 0 L315 250"
                  stroke="#2E343E"
                  strokeWidth="9"
                  fill="none"
                />
                <path
                  d="M110 250 L155 0"
                  stroke="#262B33"
                  strokeWidth="5"
                  fill="none"
                />

                <rect x="330" y="34" width="110" height="58" fill="#1E2622" />
                <text x="342" y="67" fill="#7D9685" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
                  Yashil bog'
                </text>

                <text
                  x="38"
                  y="151"
                  fill="#9DA4AF"
                  fontSize="11"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  transform="rotate(-5.4 38 151)"
                >
                  Amir Temur shoh ko'chasi
                </text>

                <circle cx="176" cy="148" r="5" fill="#4E83C4" />
                <text x="160" y="176" fill="#A9C4E8" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
                  M. Minor
                </text>

                <circle cx="288" cy="138" r="18" fill="#C2882B" fillOpacity="0.22" />
                <circle cx="288" cy="138" r="7" fill="#C2882B" />
                <rect x="298" y="96" width="152" height="30" rx="2" fill="#121417" stroke="#C2882B" strokeWidth="1" />
                <text x="310" y="115" fill="#FAF9F6" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  {RESTAURANT_CONFIG.name}
                </text>
              </svg>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#15181C] px-4 py-3 text-[12px]">
                <div className="flex items-center gap-2 text-[#CFCAC2]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D8A54D]" aria-hidden="true" />
                  <span>{RESTAURANT_CONFIG.landmark}</span>
                </div>

                <a
                  href={RESTAURANT_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#D8A54D] whitespace-nowrap transition-colors hover:text-[#FAF9F6]"
                >
                  <span>Xaritada ochish</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-[13px] text-[#9A948A] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {RESTAURANT_CONFIG.name}. Barcha huquqlar himoyalangan.
          </p>
          <p className="tabular-nums">{RESTAURANT_CONFIG.email}</p>
        </div>
      </div>
    </footer>
  );
}
