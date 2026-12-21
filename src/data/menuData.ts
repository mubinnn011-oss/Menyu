import heroUzbekFeast from '../assets/images/hero_uzbek_feast_1797869534508.jpg';
import dishToshkentOshi from '../assets/images/dish_toshkent_oshi_1797869535642.jpg';
import dishQozonKabob from '../assets/images/dish_qozon_kabob_1797869536475.jpg';
import dishShashlikAssorti from '../assets/images/dish_shashlik_assorti_1797869535370.jpg';
import dishManti from '../assets/images/dish_manti_1797869536974.jpg';
import dishCaesarSalad from '../assets/images/dish_caesar_salad_1797869537145.jpg';
import type { MenuCategory, MenuItem } from '../types/restaurant';

export const HERO_IMAGE = heroUzbekFeast;

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'barchasi', label: 'Barchasi' },
  { id: 'milliy', label: 'Milliy taomlar' },
  { id: 'yevropa', label: 'Yevropa taomlari' },
  { id: 'kaboblar', label: 'Kaboblar' },
  { id: 'salatlar', label: 'Salatlar' },
  { id: 'ichimliklar', label: 'Ichimliklar' },
  { id: 'shirinliklar', label: 'Shirinliklar' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'toshkent-oshi',
    name: "Toshkent oshi",
    category: 'milliy',
    categoryLabel: 'Milliy taomlar',
    description:
      "Lazer guruch, yumshoq qo'y go'shti, sariq sabzi, no'xat, kishmish, butun sarimsoq va bedana tuxumi bilan qozonda damlangan.",
    price: 58000,
    weight: '380 g',
    prepTime: 'Tayyor',
    image: dishToshkentOshi,
    featured: true,
    chefNote: "Oshpaz tavsiyasi",
  },
  {
    id: 'qozon-kabob',
    name: 'Qozon kabob',
    category: 'milliy',
    categoryLabel: 'Milliy taomlar',
    description:
      "Cho'yan qozonda oltin rangga kirguncha qovurilgan qo'y qovurg'asi, qarsildoq yosh kartoshka, qizil piyoz va sumax.",
    price: 89000,
    weight: '350 g',
    prepTime: '20 daqiqa',
    image: dishQozonKabob,
    featured: true,
    chefNote: "Eng mashhur",
  },
  {
    id: 'shashlik-assorti',
    name: 'Assorti shashlik (4 six)',
    category: 'kaboblar',
    categoryLabel: 'Kaboblar',
    description:
      "Saksovul cho'g'ida pishirilgan qo'y go'shti va qiyma lyulya kabob, issiq patir, marinadlangan piyoz va anor donalari bilan.",
    price: 128000,
    weight: '480 g',
    prepTime: '25 daqiqa',
    image: dishShashlikAssorti,
    featured: true,
    chefNote: "Mangalda",
  },
  {
    id: 'manti-goshtli',
    name: "Qo'lda tugilgan manti",
    category: 'milliy',
    categoryLabel: 'Milliy taomlar',
    description:
      "Yupqa xamirda qo'y go'shti va shirin piyoz bilan bug'da pishirilgan 4 dona manti, sariyog', smetana va shivit bilan.",
    price: 46000,
    weight: '320 g',
    prepTime: '20 daqiqa',
    image: dishManti,
    featured: true,
  },
  {
    id: 'sezar-salati',
    name: 'Sezar salati (tovuq bilan)',
    category: 'salatlar',
    categoryLabel: 'Salatlar',
    description:
      "Grilda qovurilgan tovuq ko'kragi, qarsildoq roman barglari, parmezan qirindisi, sarimsoqli krutonlar va klassik sous.",
    price: 52000,
    weight: '260 g',
    prepTime: '12 daqiqa',
    image: dishCaesarSalad,
    featured: true,
  },
  {
    id: 'tandir-somsa',
    name: 'Tandir somsa',
    category: 'milliy',
    categoryLabel: 'Milliy taomlar',
    description:
      "Qatlama xamirdan tandirda yopilgan, mayda to'g'ralgan mol go'shti, dumba va zira qo'shilgan xushbo'y somsa (2 dona).",
    price: 32000,
    weight: '240 g',
    prepTime: 'Tayyor',
  },
  {
    id: 'uygur-lagmon',
    name: "Qovurma lag'mon",
    category: 'milliy',
    categoryLabel: 'Milliy taomlar',
    description:
      "Qo'lda cho'zilgan ugra, mol go'shti, bolgar qalampiri, selderey, pomidor va sharqona ziravorlar aralashmasi.",
    price: 54000,
    weight: '390 g',
    prepTime: '18 daqiqa',
  },
  {
    id: 'ribay-steyk',
    name: 'Ribay steyk (Josper)',
    category: 'yevropa',
    categoryLabel: 'Yevropa taomlari',
    description:
      "Marmar mol go'shtidan tayyorlangan sersuv steyk, rozmarinli sariyog', gril sabzavotlari va qora murch sousi bilan.",
    price: 165000,
    weight: '320 g',
    prepTime: '22 daqiqa',
    chefNote: "Premium",
  },
  {
    id: 'fettuchine-alfredo',
    name: 'Fettuchine Alfredo',
    category: 'yevropa',
    categoryLabel: 'Yevropa taomlari',
    description:
      "Italyan usulida qaynatilgan lenta pasta, tovuq filesi, qo'ziqorin, qaymoqli sous va 18 oylik parmezan pishlog'i.",
    price: 68000,
    weight: '310 g',
    prepTime: '15 daqiqa',
  },
  {
    id: 'losos-gril',
    name: 'Grilda pishgan losos',
    category: 'yevropa',
    categoryLabel: 'Yevropa taomlari',
    description:
      "Norvegiya losos filesi, limonli-sariyog'li sous, bug'da pishgan brokkoli va barra yashil no'xat pyuresi.",
    price: 145000,
    weight: '280 g',
    prepTime: '20 daqiqa',
  },
  {
    id: 'qoy-jigar-shashlik',
    name: "Jigar shashlik",
    category: 'kaboblar',
    categoryLabel: 'Kaboblar',
    description:
      "Yangi qo'y jigari dumba bilan navbatma-navbat tortilgan, ko'mir cho'g'ida mayin pishirilgan kabob.",
    price: 34000,
    weight: '130 g',
    prepTime: '15 daqiqa',
  },
  {
    id: 'tovuq-qanot-kabob',
    name: 'Tovuq qanotchalari (mangalda)',
    category: 'kaboblar',
    categoryLabel: 'Kaboblar',
    description:
      "Asal, sarimsoq va paprika marinadida tayyorlangan qarsildoq tovuq qanotlari, achchiq pomidor sousi bilan.",
    price: 42000,
    weight: '220 g',
    prepTime: '18 daqiqa',
  },
  {
    id: 'achichuk-salat',
    name: 'Achichuk salati',
    category: 'salatlar',
    categoryLabel: 'Salatlar',
    description:
      "Yozgi shirin pomidor, yupqa to'g'ralgan piyoz, rayhon bargi va mayda achchiq qalampir — oshning eng yaxshi hamrohi.",
    price: 22000,
    weight: '200 g',
    prepTime: '8 daqiqa',
  },
  {
    id: 'grek-salati',
    name: 'Yunan (Grek) salati',
    category: 'salatlar',
    categoryLabel: 'Salatlar',
    description:
      "Bodring, cherry pomidor, kalamata zaytuni, qizil piyoz, yumshoq feta pishlog'i va sovuq siqilgan zaytun yog'i.",
    price: 44000,
    weight: '240 g',
    prepTime: '10 daqiqa',
  },
  {
    id: 'kok-choy',
    name: "Ko'k choy (choynak)",
    category: 'ichimliklar',
    categoryLabel: 'Ichimliklar',
    description:
      "Xushbo'y 95-sonli ko'k choy, chinni choynakda issiq holda tortiladi.",
    price: 16000,
    weight: '500 ml',
    prepTime: '5 daqiqa',
  },
  {
    id: 'anor-sharbati',
    name: 'Tabiiy anor sharbati',
    category: 'ichimliklar',
    categoryLabel: 'Ichimliklar',
    description:
      "Yangi siqilgan shirin-nordon o'zbek anori sharbati, shakar va konservantlarsiz.",
    price: 38000,
    weight: '300 ml',
    prepTime: '5 daqiqa',
  },
  {
    id: 'limonli-rayhon-choy',
    name: 'Limonli va rayhonli limonad',
    category: 'ichimliklar',
    categoryLabel: 'Ichimliklar',
    description:
      "Uy sharoitida tayyorlangan salqin ichimlik: barra limon, binafsha rayhon va yalpiz yaproqlari bilan.",
    price: 29000,
    weight: '400 ml',
    prepTime: '5 daqiqa',
  },
  {
    id: 'samarqand-paxlavasi',
    name: 'Yong‘oqli paxlava',
    category: 'shirinliklar',
    categoryLabel: 'Shirinliklar',
    description:
      "Oltin rangda qarsildoq yupqa xamir, maydalangan yong'oq va tog' asali bilan tayyorlangan sharqona shirinlik.",
    price: 36000,
    weight: '160 g',
    prepTime: 'Tayyor',
  },
  {
    id: 'medovik-tort',
    name: 'Uy medovigi',
    category: 'shirinliklar',
    categoryLabel: 'Shirinliklar',
    description:
      "Nozik asalli korjlar va smetanali-qaymoqli krem bilan qatlamlagan klassik desert.",
    price: 38000,
    weight: '170 g',
    prepTime: 'Tayyor',
  },
  {
    id: 'tiramisu-classic',
    name: 'Klassik Tiramisu',
    category: 'shirinliklar',
    categoryLabel: 'Shirinliklar',
    description:
      "Savoyardi pechenyesi, yangi damlangan espresso, maskarpone kremi va achchiq kakao upasi.",
    price: 45000,
    weight: '150 g',
    prepTime: 'Tayyor',
  },
];
