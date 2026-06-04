export type Lang = "uz" | "ru";

export function formatPrice(price: number, lang: Lang): string {
  const formatted = (price || 0).toLocaleString("ru-RU");
  const suffix = lang === "uz" ? " so'm" : " сум";
  return formatted + suffix;
}

export interface EquipmentText {
  name: string;
  category: string;
  short: string;
  description: string;
  capacity: string;
  fuel: string;
  specLabels: string[];
}

export interface Translation {
  nav: {
    home: string;
    equipment: string;
    why: string;
    process: string;
    gallery: string;
    contact: string;
    callNow: string;
  };
  loading: { prepare: string; tagline: string };
  hero: {
    badge: string;
    titleLead: string;
    titleAccent: string;
    titleTail: string;
    subtitle: string;
    rent: string;
    contact: string;
    scroll: string;
    stats: { value: string; label: string }[];
  };
  equipment: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    description: string;
    available: string;
    rented: string;
    viewDetails: string;
    perUnit: string;
    empty: string;
    items: Record<string, EquipmentText>;
  };
  modal: {
    availableNow: string;
    currentlyRented: string;
    perUnit: string;
    fullSpecs: string;
    contactToRent: string;
    telegram: string;
  };
  why: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    description: string;
    features: { title: string; description: string }[];
  };
  stats: { labels: string[] };
  process: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    description: string;
    steps: { title: string; description: string }[];
  };
  testimonials: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    description: string;
    items: { name: string; role: string; quote: string }[];
  };
  gallery: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    description: string;
    titles: string[];
  };
  cta: {
    badge: string;
    titleLead: string;
    titleAccent: string;
    description: string;
    callNow: string;
    request: string;
  };
  contact: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    description: string;
    phone: string;
    telegram: string;
    email: string;
    address: string;
    addressValue: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    equipmentLabel: string;
    equipmentPlaceholder: string;
    equipmentOther: string;
    messageLabel: string;
    messagePlaceholder: string;
    send: string;
    sent: string;
    mapTitle: string;
  };
  footer: {
    about: string;
    quickLinks: string;
    equipment: string;
    contact: string;
    addressValue: string;
    rights: string;
    privacy: string;
    terms: string;
  };
  telegramFloat: string;
}

export const translations: Record<Lang, Translation> = {
  uz: {
    nav: {
      home: "Bosh sahifa",
      equipment: "Texnika",
      why: "Nega biz",
      process: "Jarayon",
      gallery: "Galereya",
      contact: "Aloqa",
      callNow: "Qo'ng'iroq qiling",
    },
    loading: {
      prepare: "Texnika tayyorlanmoqda…",
      tagline: "Qurilish texnikasi ijarasi",
    },
    hero: {
      badge: "300+ pudratchi bizga ishonadi",
      titleLead: "Professional",
      titleAccent: "qurilish texnikasi",
      titleTail: "ijarasi",
      subtitle:
        "Har bir loyiha uchun ishonchli texnika yechimlari. Zamonaviy ekskavator, kran, yuklagich va boshqalarni ijaraga oling — o'z vaqtida yetkazib beramiz, 24/7 qo'llab-quvvatlaymiz.",
      rent: "Texnika ijarasi",
      contact: "Biz bilan bog'laning",
      scroll: "Pastga",
      stats: [
        { value: "150+", label: "Texnika" },
        { value: "10+", label: "Yil tajriba" },
        { value: "24/7", label: "Qo'llab-quvvatlash" },
      ],
    },
    equipment: {
      eyebrow: "Bizning park",
      titleLead: "Ishga tayyor",
      titleAccent: "premium texnika",
      description:
        "Kundalik, haftalik va oylik ijaraga mo'ljallangan, yaxshi saqlangan zamonaviy qurilish texnikalarimizning keng turini ko'rib chiqing.",
      available: "Mavjud",
      rented: "Band",
      viewDetails: "Batafsil ko'rish",
      perUnit: "kun",
      empty: "Hozircha mahsulotlar mavjud emas.",
      items: {
        excavator: {
          name: "Gidravlik ekskavator",
          category: "Yer ishlari",
          short:
            "Qazish, transheya va og'ir buzish ishlari uchun yuqori unumdor gusenitsali ekskavator.",
          description:
            "22 tonnali gidravlik gusenitsali ekskavatorimiz eng murakkab obyektlarda ham ajoyib qazish kuchini va barqarorlikni ta'minlaydi. Tejamkor dvigatel, ilg'or gidravlika va keng kabinaga ega — poydevor, transheya, tekislash va buzish ishlari uchun ishonchli yordamchi.",
          capacity: "1.2 m³ cho'mich · 22 t",
          fuel: "Dizel",
          specLabels: [
            "Ish og'irligi",
            "Dvigatel quvvati",
            "Maks. qazish chuqurligi",
            "Cho'mich sig'imi",
            "Maks. uzunlik",
          ],
        },
        bulldozer: {
          name: "Gusenitsali buldozer",
          category: "Yer ishlari",
          short:
            "Tekislash, surish va yer tozalash uchun quvvatli gusenitsali buldozer.",
          description:
            "Katta hajmdagi tuproqni aniqlik bilan ko'chirish uchun yaratilgan mustahkam buldozer. Kuchli pichog'i va past bosimli gusenitsalari yer tozalash, tekislash va materiallarni yig'ishni osonlashtiradi.",
          capacity: "3.4 m³ pichoq · 20 t",
          fuel: "Dizel",
          specLabels: [
            "Ish og'irligi",
            "Dvigatel quvvati",
            "Pichoq sig'imi",
            "Pichoq kengligi",
            "Yer bosimi",
          ],
        },
        crane: {
          name: "Mobil minora kran",
          category: "Ko'tarish",
          short:
            "Balandlikka ko'tarish va og'ir yuklarni joylash uchun universal mobil kran.",
          description:
            "Og'ir yuklarni ajoyib balandlikka ko'taring. Teleskopik strela, ilg'or yuk cheklagichi va silliq boshqaruv tizimi bilan ko'p qavatli qurilish va aniq joylash ishlari uchun mo'ljallangan.",
          capacity: "80 t maks · 60 m strela",
          fuel: "Dizel",
          specLabels: [
            "Maks. ko'tarish quvvati",
            "Maks. strela uzunligi",
            "Maks. ko'tarish balandligi",
            "Dvigatel quvvati",
            "Harakat tezligi",
          ],
        },
        loader: {
          name: "G'ildirakli yuklagich",
          category: "Material tashish",
          short:
            "Yuklash, saqlash va materiallarni tashish uchun universal frontal yuklagich.",
          description:
            "Tez ish sikllari va a'lo cho'mich to'ldirish uchun mo'ljallangan yuqori unumdor yuklagich. Tejamkor va qulay kabinaga ega — qum-shag'al yuklash va obyekt logistikasi uchun ideal.",
          capacity: "3.0 m³ cho'mich · 17 t",
          fuel: "Dizel",
          specLabels: [
            "Ish og'irligi",
            "Dvigatel quvvati",
            "Cho'mich sig'imi",
            "Uzib chiqarish kuchi",
            "Ag'darish balandligi",
          ],
        },
        "road-roller": {
          name: "Vibratsion yo'l katogi",
          category: "Zichlash",
          short:
            "Tuproq va asfaltni zichlash uchun bir barabanli vibratsion katok.",
          description:
            "Yo'llar, qiyaliklar va poydevorlarda mukammal zichlikka erishing. Yuqori amplitudali vibratsiya tizimi turli xil tuproq va asfalt qatlamlarida barqaror natija beradi.",
          capacity: "2.13 m baraban · 12 t",
          fuel: "Dizel",
          specLabels: [
            "Ish og'irligi",
            "Baraban kengligi",
            "Dvigatel quvvati",
            "Markazdan qochma kuch",
            "Vibratsiya chastotasi",
          ],
        },
        "concrete-mixer": {
          name: "Beton aralashtirgich",
          category: "Beton",
          short:
            "Tayyor beton aralashmasini o'z vaqtida yetkazish uchun transit mikser.",
          description:
            "Beton quyishni jadval bo'yicha bajaring. Yuqori unumli baraban va gidravlik privod transport davomida bir tekis aralashmani ta'minlab, yangi va sifatli betonni yetkazib beradi.",
          capacity: "8 m³ baraban · 10 t",
          fuel: "Dizel",
          specLabels: [
            "Baraban sig'imi",
            "Dvigatel quvvati",
            "Aralashtirish tezligi",
            "Suv baki",
            "Tushirish balandligi",
          ],
        },
        "dump-truck": {
          name: "Og'ir samosval",
          category: "Tashish",
          short:
            "Qum-shag'al, tuproq va chiqindilarni tashish uchun mustahkam samosval.",
          description:
            "Katta hajmdagi materialni tez ko'chiring. Mustahkam korpus, quvvatli uzatma va tez gidravlik ag'darish unumdorlikni oshiradi.",
          capacity: "20 m³ korpus · 30 t",
          fuel: "Dizel",
          specLabels: [
            "Yuk ko'tarish",
            "Korpus hajmi",
            "Dvigatel quvvati",
            "Maks. tezlik",
            "Ag'darish burchagi",
          ],
        },
        forklift: {
          name: "Sanoat pogruzchigi",
          category: "Material tashish",
          short:
            "Ombor va obyektda materiallarni tashish uchun dizel pogruzchik.",
          description:
            "Paddonlar va og'ir yuklarni ishonch bilan tashing. Keng ko'rish ustuni va silliq gidravlikaga ega — ombor, hovli va qurilish logistikasi uchun ideal.",
          capacity: "3.5 t ko'tarish · 4.5 m",
          fuel: "Dizel",
          specLabels: [
            "Yuk ko'tarish quvvati",
            "Maks. ko'tarish balandligi",
            "Dvigatel quvvati",
            "Burilish radiusi",
            "Ustun turi",
          ],
        },
      },
    },
    modal: {
      availableNow: "Hozir mavjud",
      currentlyRented: "Hozir band",
      perUnit: "kun",
      fullSpecs: "To'liq xususiyatlari",
      contactToRent: "Qo'ng'iroq qilish",
      telegram: "Telegram",
    },
    why: {
      eyebrow: "Nega aynan biz",
      titleLead: "Pudratchilar",
      titleAccent: "ishonadigan hamkor",
      description:
        "Biz zamonaviy park, adolatli narxlar va sifatli xizmatni birlashtirib, loyihangizni jadval va byudjetda saqlaymiz.",
      features: [
        {
          title: "Zamonaviy texnika",
          description:
            "Yetakchi ishlab chiqaruvchilarning so'nggi rusumdagi, mukammal holatda saqlanadigan doimo yangilanib turuvchi parki.",
        },
        {
          title: "Hamyonbop narxlar",
          description:
            "Shaffof va raqobatbardosh kunlik, haftalik va oylik narxlar — loyihangiz byudjetiga moslashtirilgan moslashuvchan paketlar.",
        },
        {
          title: "Tez yetkazib berish",
          description:
            "O'z transport parkimiz bilan obyektingizga o'z vaqtida yetkazib berish — qayerda va qachon kerak bo'lsa.",
        },
        {
          title: "Professional xizmat",
          description:
            "Sertifikatlangan operatorlar va profilaktik texnik xizmat dasturi xavfsizlik va ishonchlilikni kafolatlaydi.",
        },
        {
          title: "24/7 qo'llab-quvvatlash",
          description:
            "Kechayu kunduz texnik yordam va tezkor obyektga chiqish loyihangizni to'xtatmaydi.",
        },
        {
          title: "Tajribali jamoa",
          description:
            "Har bir vazifa uchun to'g'ri texnikani tanlashda 10 yildan ortiq soha tajribasi.",
        },
      ],
    },
    stats: {
      labels: [
        "Bajarilgan loyiha",
        "Parkdagi texnika",
        "Mamnun mijoz",
        "Yillik tajriba",
      ],
    },
    process: {
      eyebrow: "Qanday ishlaydi",
      titleLead: "Ijara",
      titleAccent: "oson va sodda",
      description:
        "Tanlashdan yetkazib berishgacha — bizning soddalashtirilgan to'rt bosqichli jarayonimiz kerakli texnikani obyektingizga tezda yetkazadi.",
      steps: [
        {
          title: "Texnikani tanlang",
          description:
            "Keng parkimizni ko'rib chiqing va loyihangizga mos texnikani tanlang.",
        },
        {
          title: "Narx so'rang",
          description:
            "Ijara tafsilotlarini yuboring va bir necha soat ichida shaffof narx oling — yashirin to'lovlarsiz.",
        },
        {
          title: "Buyurtmani tasdiqlang",
          description:
            "Narxni tasdiqlang, shartnomani imzolang va yetkazib berish sanasini belgilang.",
        },
        {
          title: "Texnika yetkazib berish",
          description:
            "To'liq xizmat ko'rsatilgan, ishga tayyor texnikani obyektingizga o'z vaqtida yetkazamiz.",
        },
      ],
    },
    testimonials: {
      eyebrow: "Sharhlar",
      titleLead: "Mijozlarimiz",
      titleAccent: "nima deydi",
      description:
        "Soha bo'ylab pudratchilar, quruvchilar va muhandislar bizga ishonadi.",
      items: [
        {
          name: "Dilshod Karimov",
          role: "Obyekt menejeri, Karimov Qurilish",
          quote:
            "LUCK IDEAL ekskavator va yuklagichni bir kun oldin, mukammal xizmat ko'rsatilgan holda yetkazib berdi. Ularning ishonchliligi har bir loyiha uchun asosiy hamkorimizga aylantirdi.",
        },
        {
          name: "Sofiya Bennett",
          role: "Loyiha muhandisi, Bennett Infrastructure",
          quote:
            "Park haqiqatan ham zamonaviy va qo'llab-quvvatlash jamoasi ajoyib. Qisqa muddatda mikser mashinalari bironta ham siklni o'tkazib yubormadi.",
        },
        {
          name: "Marcus Reed",
          role: "Bosh pudratchi, Reed Builders",
          quote:
            "Shaffof narxlar, hech qanday kutilmagan holatlar va shunchaki ishlaydigan texnikalar. LUCK IDEAL bizga ko'plab to'xtab qolish soatlarini tejadi.",
        },
        {
          name: "Elena Volkova",
          role: "Operatsiyalar direktori, Volkov Qurilish",
          quote:
            "Birinchi narxdan oxirgi olib ketishgacha jarayon mukammal kechdi. Ularning 24/7 qo'llab-quvvatlash liniyasi haqiqiy — tunda qo'ng'iroq qildik, tongda texnik obyektda edi.",
        },
      ],
    },
    gallery: {
      eyebrow: "Bizning ishlarimiz",
      titleLead: "Biz quvvatlagan",
      titleAccent: "loyihalar",
      description:
        "LUCK IDEAL texnikasi yordamida amalga oshirilgan qurilish loyihalarining bir qismi.",
      titles: [
        "Avtomagistral infratuzilmasi",
        "Shahar ko'p qavatli binosi",
        "Tijorat qurilishi",
        "Qazish obyekti",
        "Metall konstruksiya",
        "Beton ishlari",
      ],
    },
    cta: {
      badge: "Keling, birga quramiz",
      titleLead: "Keyingi loyihangiz uchun",
      titleAccent: "texnika kerakmi?",
      description:
        "Bir necha soat ichida shaffof narx oling. Jamoamiz sizga mos texnikani tanlab, o'z vaqtida yetkazib berishga tayyor.",
      callNow: "Qo'ng'iroq qiling",
      request: "Ijara so'rash",
    },
    contact: {
      eyebrow: "Biz bilan bog'laning",
      titleLead: "Ijara narxini",
      titleAccent: "so'rang",
      description:
        "Loyihangiz haqida ayting va biz sizga moslashtirilgan narxni tezda yuboramiz.",
      phone: "Telefon",
      telegram: "Telegram",
      email: "Email",
      address: "Ofis manzili",
      addressValue: "Sanoat ko'chasi 12, Toshkent, O'zbekiston",
      nameLabel: "To'liq ism",
      namePlaceholder: "Ism Familiya",
      phoneLabel: "Telefon",
      phonePlaceholder: "+998 (90) 000-00-00",
      emailLabel: "Email",
      emailPlaceholder: "siz@kompaniya.uz",
      equipmentLabel: "Kerakli texnika",
      equipmentPlaceholder: "Texnikani tanlang",
      equipmentOther: "Boshqa / Aniq emas",
      messageLabel: "Loyiha tafsilotlari",
      messagePlaceholder:
        "Loyihangiz, sanalar va joylashuv haqida ayting…",
      send: "So'rov yuborish",
      sent: "Yuborildi!",
      mapTitle: "LUCK IDEAL joylashuvi",
    },
    footer: {
      about:
        "10 yildan ortiq soha tajribasiga tayangan holda har bir loyiha uchun ishonchli texnika yechimlarini yetkazib beruvchi premium qurilish texnikasi ijarasi.",
      quickLinks: "Tezkor havolalar",
      equipment: "Texnika",
      contact: "Aloqa",
      addressValue: "Sanoat ko'chasi 12, Toshkent, O'zbekiston",
      rights: "Barcha huquqlar himoyalangan.",
      privacy: "Maxfiylik siyosati",
      terms: "Foydalanish shartlari",
    },
    telegramFloat: "Telegram'da yozing",
  },

  ru: {
    nav: {
      home: "Главная",
      equipment: "Техника",
      why: "Почему мы",
      process: "Процесс",
      gallery: "Галерея",
      contact: "Контакты",
      callNow: "Позвонить",
    },
    loading: {
      prepare: "Подготовка техники…",
      tagline: "Аренда строительной техники",
    },
    hero: {
      badge: "Нам доверяют 300+ подрядчиков",
      titleLead: "Профессиональная",
      titleAccent: "аренда строительной",
      titleTail: "техники",
      subtitle:
        "Надёжные решения для любого проекта. Арендуйте современные экскаваторы, краны, погрузчики и другую технику — доставка вовремя, поддержка 24/7.",
      rent: "Арендовать технику",
      contact: "Связаться с нами",
      scroll: "Вниз",
      stats: [
        { value: "150+", label: "Единиц техники" },
        { value: "10+", label: "Лет опыта" },
        { value: "24/7", label: "Поддержка" },
      ],
    },
    equipment: {
      eyebrow: "Наш парк",
      titleLead: "Готовая к работе",
      titleAccent: "премиальная техника",
      description:
        "Ознакомьтесь с широким ассортиментом ухоженной современной строительной техники, доступной для суточной, недельной и месячной аренды.",
      available: "Доступно",
      rented: "Занято",
      viewDetails: "Подробнее",
      perUnit: "день",
      empty: "Товары пока отсутствуют.",
      items: {
        excavator: {
          name: "Гидравлический экскаватор",
          category: "Земляные работы",
          short:
            "Высокопроизводительный гусеничный экскаватор для копки, рытья траншей и сноса.",
          description:
            "Наш 22-тонный гидравлический гусеничный экскаватор обеспечивает исключительное усилие копания и устойчивость на самых сложных объектах. Экономичный двигатель, передовая гидравлика и просторная кабина — надёжный помощник для фундаментов, траншей, планировки и сноса.",
          capacity: "Ковш 1.2 m³ · 22 т",
          fuel: "Дизель",
          specLabels: [
            "Рабочая масса",
            "Мощность двигателя",
            "Макс. глубина копания",
            "Объём ковша",
            "Макс. вылет",
          ],
        },
        bulldozer: {
          name: "Гусеничный бульдозер",
          category: "Земляные работы",
          short:
            "Мощный гусеничный бульдозер для планировки, толкания и расчистки.",
          description:
            "Прочный бульдозер, созданный для перемещения больших объёмов грунта с точностью. Мощный отвал и гусеницы низкого давления упрощают расчистку, планировку и формирование отвалов.",
          capacity: "Отвал 3.4 m³ · 20 т",
          fuel: "Дизель",
          specLabels: [
            "Рабочая масса",
            "Мощность двигателя",
            "Объём отвала",
            "Ширина отвала",
            "Давление на грунт",
          ],
        },
        crane: {
          name: "Мобильный башенный кран",
          category: "Подъём",
          short:
            "Универсальный мобильный кран для высотного подъёма и точной установки.",
          description:
            "Поднимайте тяжёлые грузы на впечатляющую высоту. Телескопическая стрела, передовой ограничитель нагрузки и плавное управление — для высотного строительства и точной установки.",
          capacity: "80 т макс · стрела 60 m",
          fuel: "Дизель",
          specLabels: [
            "Макс. грузоподъёмность",
            "Макс. длина стрелы",
            "Макс. высота подъёма",
            "Мощность двигателя",
            "Скорость передвижения",
          ],
        },
        loader: {
          name: "Колёсный погрузчик",
          category: "Перегрузка",
          short:
            "Универсальный фронтальный погрузчик для погрузки, складирования и перевозки.",
          description:
            "Высокопроизводительный погрузчик с быстрыми циклами и отличным наполнением ковша. Экономичный и с удобной кабиной — идеален для погрузки инертных материалов и логистики на объекте.",
          capacity: "Ковш 3.0 m³ · 17 т",
          fuel: "Дизель",
          specLabels: [
            "Рабочая масса",
            "Мощность двигателя",
            "Объём ковша",
            "Усилие отрыва",
            "Высота разгрузки",
          ],
        },
        "road-roller": {
          name: "Вибрационный каток",
          category: "Уплотнение",
          short:
            "Одновальцовый вибрационный каток для уплотнения грунта и асфальта.",
          description:
            "Достигайте идеальной плотности на дорогах, насыпях и основаниях. Система вибрации высокой амплитуды обеспечивает стабильный результат на разных грунтах и слоях асфальта.",
          capacity: "Вал 2.13 m · 12 т",
          fuel: "Дизель",
          specLabels: [
            "Рабочая масса",
            "Ширина вальца",
            "Мощность двигателя",
            "Центробежная сила",
            "Частота вибрации",
          ],
        },
        "concrete-mixer": {
          name: "Бетоносмеситель",
          category: "Бетон",
          short:
            "Автобетоносмеситель для своевременной доставки готовой бетонной смеси.",
          description:
            "Соблюдайте график заливки. Высокоэффективный барабан и гидропривод обеспечивают однородную смесь при транспортировке, доставляя свежий качественный бетон.",
          capacity: "Барабан 8 m³ · 10 т",
          fuel: "Дизель",
          specLabels: [
            "Объём барабана",
            "Мощность двигателя",
            "Скорость смешивания",
            "Бак для воды",
            "Высота выгрузки",
          ],
        },
        "dump-truck": {
          name: "Тяжёлый самосвал",
          category: "Перевозка",
          short:
            "Прочный самосвал для перевозки инертных материалов, грунта и мусора.",
          description:
            "Быстро перемещайте большие объёмы материала. Усиленный кузов, мощная трансмиссия и быстрый гидравлический подъём повышают производительность.",
          capacity: "Кузов 20 m³ · 30 т",
          fuel: "Дизель",
          specLabels: [
            "Грузоподъёмность",
            "Объём кузова",
            "Мощность двигателя",
            "Макс. скорость",
            "Угол опрокидывания",
          ],
        },
        forklift: {
          name: "Промышленный погрузчик",
          category: "Перегрузка",
          short:
            "Дизельный погрузчик для перемещения материалов на складе и объекте.",
          description:
            "Уверенно перемещайте паллеты и тяжёлые грузы. Мачта с хорошим обзором и плавная гидравлика — идеален для складов, площадок и строительной логистики.",
          capacity: "Подъём 3.5 т · 4.5 m",
          fuel: "Дизель",
          specLabels: [
            "Грузоподъёмность",
            "Макс. высота подъёма",
            "Мощность двигателя",
            "Радиус разворота",
            "Тип мачты",
          ],
        },
      },
    },
    modal: {
      availableNow: "Доступно сейчас",
      currentlyRented: "Сейчас занято",
      perUnit: "день",
      fullSpecs: "Полные характеристики",
      contactToRent: "Позвонить",
      telegram: "Telegram",
    },
    why: {
      eyebrow: "Почему именно мы",
      titleLead: "Партнёр, которому",
      titleAccent: "доверяют подрядчики",
      description:
        "Мы сочетаем современный парк, честные цены и безупречный сервис, чтобы ваш проект шёл по графику и в рамках бюджета.",
      features: [
        {
          title: "Современная техника",
          description:
            "Постоянно обновляемый парк техники последних моделей от ведущих производителей в идеальном состоянии.",
        },
        {
          title: "Доступные цены",
          description:
            "Прозрачные и конкурентные суточные, недельные и месячные тарифы с гибкими пакетами под ваш бюджет.",
        },
        {
          title: "Быстрая доставка",
          description:
            "Своевременная доставка на ваш объект собственным транспортом — туда, где и когда нужно.",
        },
        {
          title: "Профессиональный сервис",
          description:
            "Сертифицированные операторы и программа профилактического обслуживания гарантируют безопасность и надёжность.",
        },
        {
          title: "Поддержка 24/7",
          description:
            "Круглосуточная техническая помощь и быстрый выезд на объект не дадут вашему проекту остановиться.",
        },
        {
          title: "Опытная команда",
          description:
            "Более 10 лет опыта в подборе правильной техники под любую задачу.",
        },
      ],
    },
    stats: {
      labels: [
        "Завершённых проектов",
        "Единиц техники",
        "Довольных клиентов",
        "Лет опыта",
      ],
    },
    process: {
      eyebrow: "Как это работает",
      titleLead: "Аренда —",
      titleAccent: "это просто",
      description:
        "От выбора до доставки — наш упрощённый процесс из четырёх шагов быстро доставит нужную технику на ваш объект.",
      steps: [
        {
          title: "Выберите технику",
          description:
            "Просмотрите наш обширный парк и выберите технику под задачи проекта.",
        },
        {
          title: "Запросите цену",
          description:
            "Отправьте детали аренды и получите прозрачную цену в течение часов — без скрытых платежей.",
        },
        {
          title: "Подтвердите заказ",
          description:
            "Согласуйте цену, подпишите договор и зафиксируйте дату доставки.",
        },
        {
          title: "Доставка техники",
          description:
            "Доставляем полностью обслуженную, готовую к работе технику прямо на ваш объект по графику.",
        },
      ],
    },
    testimonials: {
      eyebrow: "Отзывы",
      titleLead: "Что говорят",
      titleAccent: "наши клиенты",
      description:
        "Нам доверяют подрядчики, строители и инженеры по всей отрасли.",
      items: [
        {
          name: "Дильшод Каримов",
          role: "Менеджер объекта, Karimov Qurilish",
          quote:
            "LUCK IDEAL доставил экскаватор и погрузчик на день раньше, идеально обслуженными. Их надёжность сделала их нашим основным партнёром по аренде.",
        },
        {
          name: "София Беннетт",
          role: "Инженер проекта, Bennett Infrastructure",
          quote:
            "Парк действительно современный, а команда поддержки превосходна. В сжатые сроки автомиксеры не пропустили ни одного цикла.",
        },
        {
          name: "Маркус Рид",
          role: "Генеральный подрядчик, Reed Builders",
          quote:
            "Прозрачные цены, никаких сюрпризов и техника, которая просто работает. LUCK IDEAL сэкономил нам массу часов простоя.",
        },
        {
          name: "Елена Волкова",
          role: "Директор по операциям, Volkov Qurilish",
          quote:
            "От первой цены до вывоза всё прошло безупречно. Их линия поддержки 24/7 — не просто слова: мы звонили ночью, к рассвету техник был на объекте.",
        },
      ],
    },
    gallery: {
      eyebrow: "Наши работы",
      titleLead: "Проекты, которые мы",
      titleAccent: "обеспечили",
      description:
        "Часть строительных проектов, реализованных с техникой LUCK IDEAL.",
      titles: [
        "Дорожная инфраструктура",
        "Городская высотка",
        "Коммерческое строительство",
        "Объект земляных работ",
        "Монтаж металлоконструкций",
        "Бетонные работы",
      ],
    },
    cta: {
      badge: "Давайте строить вместе",
      titleLead: "Нужна техника для",
      titleAccent: "вашего проекта?",
      description:
        "Получите прозрачную цену в течение часов. Наша команда готова подобрать идеальную технику и доставить её вовремя.",
      callNow: "Позвонить",
      request: "Запросить аренду",
    },
    contact: {
      eyebrow: "Свяжитесь с нами",
      titleLead: "Запросите",
      titleAccent: "цену аренды",
      description:
        "Расскажите о вашем проекте, и мы быстро вышлем индивидуальное предложение.",
      phone: "Телефон",
      telegram: "Telegram",
      email: "Email",
      address: "Адрес офиса",
      addressValue: "ул. Промышленная 12, Ташкент, Узбекистан",
      nameLabel: "Полное имя",
      namePlaceholder: "Имя Фамилия",
      phoneLabel: "Телефон",
      phonePlaceholder: "+998 (90) 000-00-00",
      emailLabel: "Email",
      emailPlaceholder: "вы@компания.uz",
      equipmentLabel: "Нужная техника",
      equipmentPlaceholder: "Выберите технику",
      equipmentOther: "Другое / Не уверен",
      messageLabel: "Детали проекта",
      messagePlaceholder:
        "Расскажите о проекте, сроках и месте…",
      send: "Отправить запрос",
      sent: "Отправлено!",
      mapTitle: "Расположение LUCK IDEAL",
    },
    footer: {
      about:
        "Премиальная аренда строительной техники, обеспечивающая надёжные решения для любого проекта, опираясь на более чем 10 лет опыта в отрасли.",
      quickLinks: "Быстрые ссылки",
      equipment: "Техника",
      contact: "Контакты",
      addressValue: "ул. Промышленная 12, Ташкент, Узбекистан",
      rights: "Все права защищены.",
      privacy: "Политика конфиденциальности",
      terms: "Условия использования",
    },
    telegramFloat: "Напишите в Telegram",
  },
};

export const equipmentOrder = [
  "excavator",
  "bulldozer",
  "crane",
  "loader",
  "road-roller",
  "concrete-mixer",
  "dump-truck",
  "forklift",
];
