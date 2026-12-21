import { RESTAURANT_CONFIG } from '../data/restaurantConfig';

const HIGHLIGHTS = [
  {
    value: '12+',
    label: 'Yillik tajriba',
    detail: "2012-yildan beri Toshkent mehmonlariga xizmat ko'rsatamiz.",
  },
  {
    value: '180',
    label: "O'rinli shinam zal",
    detail: 'Asosiy zal, sharqona xonalar va oilaviy VIP kabinalar.',
  },
  {
    value: '100%',
    label: 'Halol mahsulotlar',
    detail: "Har kuni yangi so'yilgan go'sht va mahalliy dehqon sabzavotlari.",
  },
];

export function AboutSection() {
  return (
    <section
      id="biz-haqimizda"
      className="bg-[#121417] py-20 text-[#FAF9F6] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#D8A54D]">
              Biz haqimizda
            </p>
            <h2 className="mt-3 font-display text-balance text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.12] text-[#FAF9F6]">
              An'analarga sodiq, zamonaviy dasturxon
            </h2>
          </div>

          <div className="space-y-5 text-[16px] leading-[1.75] text-[#CFCAC2] lg:col-span-7">
            <p>
              <strong className="font-semibold text-[#FAF9F6]">
                {RESTAURANT_CONFIG.name}
              </strong>{' '}
              — bu qadimiy Samarqand va Toshkent oshpazlik maktabining eng yaxshi
              retseptlarini zamonaviy xizmat madaniyati bilan birlashtirgan maskan.
              Bizda har bir taom, jumladan qo'lda cho'zilgan lag'mon, bug'da pishgan
              manti va saksovul cho'g'idagi kaboblar, buyurtmadan so'ng yangidan
              tayyorlanadi.
            </p>
            <p>
              Milliy dasturxon bilan bir qatorda, Yevropa oshxonasini yoqtiruvchi
              mehmonlarimiz uchun Josper pechida pishirilgan steyklar, yangi salatlar
              va mualliflik desertlarini taklif etamiz. Oilaviy kechki ovqat, ish
              bo'yicha uchrashuv yoki unutilmas tantana — har bir tashrifingiz iliq
              xotira bo'lib qolishi uchun harakat qilamiz.
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/12 pt-12 sm:grid-cols-3">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label}>
              <p className="font-display text-5xl font-semibold tabular-nums text-[#D8A54D]">
                {item.value}
              </p>
              <p className="mt-2 text-[15px] font-semibold text-[#FAF9F6]">
                {item.label}
              </p>
              <p className="mt-1 text-[14px] leading-relaxed text-[#B5AFA4]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
