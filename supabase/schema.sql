-- ============================================================================
--  LUCK IDEAL — Supabase schema
--  Run this once in the Supabase SQL Editor (Dashboard → SQL → New query).
--  It creates the equipment table, security policies, and seeds 8 items.
-- ============================================================================

-- 1. TABLE -------------------------------------------------------------------
create table if not exists public.equipment (
  id              uuid primary key default gen_random_uuid(),
  name_uz         text not null,
  name_ru         text not null,
  category_uz     text not null default '',
  category_ru     text not null default '',
  short_uz        text not null default '',
  short_ru        text not null default '',
  description_uz  text not null default '',
  description_ru  text not null default '',
  capacity_uz     text not null default '',
  capacity_ru     text not null default '',
  fuel_uz         text not null default 'Elektr',
  fuel_ru         text not null default 'Электрический',
  price           numeric not null default 0,
  image           text not null default '',
  gallery         text[] not null default '{}',
  specs           jsonb  not null default '[]'::jsonb,
  available       boolean not null default true,
  sort_order      integer not null default 0,
  created_at      timestamptz not null default now()
);

create index if not exists equipment_sort_idx on public.equipment (sort_order);

-- 2. ROW LEVEL SECURITY ------------------------------------------------------
alter table public.equipment enable row level security;

-- Public (anon) may READ every row. Writes are only possible with the
-- service_role key (used server-side by the admin panel), which bypasses RLS.
drop policy if exists "Public read equipment" on public.equipment;
create policy "Public read equipment"
  on public.equipment for select
  using (true);

-- 3. SEED DATA ---------------------------------------------------------------
-- Only seeds when the table is empty, so re-running this file is safe.
insert into public.equipment
  (name_uz, name_ru, category_uz, category_ru, short_uz, short_ru,
   description_uz, description_ru, capacity_uz, capacity_ru,
   fuel_uz, fuel_ru, price, image, gallery, specs, available, sort_order)
select
  x.name_uz, x.name_ru, x.category_uz, x.category_ru, x.short_uz, x.short_ru,
  x.description_uz, x.description_ru, x.capacity_uz, x.capacity_ru,
  x.fuel_uz, x.fuel_ru, x.price, x.image, x.gallery, x.specs, x.available, x.sort_order
from jsonb_to_recordset($seed$
[
  {
    "name_uz":"Elektr drel","name_ru":"Электрическая дрель",
    "category_uz":"Burg'ulash","category_ru":"Сверление",
    "short_uz":"Yog'och, metall va plastmassada teshik ochish uchun kuchli elektr drel.",
    "short_ru":"Мощная электрическая дрель для сверления отверстий в дереве, металле и пластике.",
    "description_uz":"Professional darajadagi elektr drel — uy ta'miri va qurilish ishlarida ishonchli yordamchi. Tezlikni sozlash, teskari aylantirish va qulay tutqich bilan jihozlangan.",
    "description_ru":"Профессиональная электрическая дрель — надёжный помощник в ремонте и строительстве. Регулировка скорости, реверс и удобная рукоятка.",
    "capacity_uz":"13 mm patron · 850 W","capacity_ru":"Патрон 13 мм · 850 Вт",
    "fuel_uz":"Elektr","fuel_ru":"Электрический","price":250000,
    "image":"https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80",
    "gallery":["https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80"],
    "specs":[
      {"label_uz":"Quvvat","label_ru":"Мощность","value":"850 W"},
      {"label_uz":"Patron diametri","label_ru":"Диаметр патрона","value":"13 mm"},
      {"label_uz":"Tezlik","label_ru":"Скорость","value":"0–3000 rpm"},
      {"label_uz":"Og'irlik","label_ru":"Вес","value":"1.8 kg"},
      {"label_uz":"Kabel uzunligi","label_ru":"Длина кабеля","value":"2.5 m"}
    ],
    "available":true,"sort_order":1
  },
  {
    "name_uz":"Bolgarka (USM)","name_ru":"Болгарка (УШМ)",
    "category_uz":"Kesish va silliqlash","category_ru":"Резка и шлифовка",
    "short_uz":"Metall, tosh va boshqa materiallarni kesish hamda silliqlash uchun universal bolgarka.",
    "short_ru":"Универсальная болгарка для резки и шлифовки металла, камня и других материалов.",
    "description_uz":"Professional bolgarka — kesish, silliqlash va tozalash ishlarini tez va sifatli bajaradi. Himoya qopqog'i va vibratsiyaga qarshi tutqich bilan ta'minlangan.",
    "description_ru":"Профессиональная болгарка — быстро и качественно выполняет резку, шлифовку и зачистку. Оснащена защитным кожухом и антивибрационной рукояткой.",
    "capacity_uz":"125 mm disk · 1200 W","capacity_ru":"Диск 125 мм · 1200 Вт",
    "fuel_uz":"Elektr","fuel_ru":"Электрический","price":200000,
    "image":"https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=1200&q=80",
    "gallery":["https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=1200&q=80"],
    "specs":[
      {"label_uz":"Quvvat","label_ru":"Мощность","value":"1200 W"},
      {"label_uz":"Disk diametri","label_ru":"Диаметр диска","value":"125 mm"},
      {"label_uz":"Tezlik","label_ru":"Скорость","value":"11,000 rpm"},
      {"label_uz":"Og'irlik","label_ru":"Вес","value":"2.3 kg"},
      {"label_uz":"Shpindel o'lchami","label_ru":"Размер шпинделя","value":"M14"}
    ],
    "available":true,"sort_order":2
  },
  {
    "name_uz":"Perforator","name_ru":"Перфоратор",
    "category_uz":"Burg'ulash","category_ru":"Сверление",
    "short_uz":"Beton, g'isht va toshda teshik ochish uchun zarbali perforator.",
    "short_ru":"Ударный перфоратор для сверления отверстий в бетоне, кирпиче и камне.",
    "description_uz":"Kuchli perforator — beton va g'isht devorlarda ishlash uchun ideal. Uch rejimli ish: burg'ulash, zarbali burg'ulash va faqat zarba. SDS-Plus patron tizimi.",
    "description_ru":"Мощный перфоратор — идеален для работы по бетону и кирпичу. Три режима: сверление, ударное сверление и только удар. Система патрона SDS-Plus.",
    "capacity_uz":"26 mm beton · 800 W","capacity_ru":"Бетон 26 мм · 800 Вт",
    "fuel_uz":"Elektr","fuel_ru":"Электрический","price":300000,
    "image":"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80",
    "gallery":["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80"],
    "specs":[
      {"label_uz":"Quvvat","label_ru":"Мощность","value":"800 W"},
      {"label_uz":"Maks. beton diametri","label_ru":"Макс. диаметр по бетону","value":"26 mm"},
      {"label_uz":"Zarba energiyasi","label_ru":"Энергия удара","value":"2.8 J"},
      {"label_uz":"Og'irlik","label_ru":"Вес","value":"3.0 kg"},
      {"label_uz":"Patron turi","label_ru":"Тип патрона","value":"SDS-Plus"}
    ],
    "available":true,"sort_order":3
  },
  {
    "name_uz":"Lobzik","name_ru":"Электролобзик",
    "category_uz":"Kesish","category_ru":"Резка",
    "short_uz":"Yog'och, plastmassa va yupqa metallni egri va to'g'ri chiziq bo'ylab kesish uchun lobzik.",
    "short_ru":"Электролобзик для прямого и фигурного распила дерева, пластика и тонкого металла.",
    "description_uz":"Aniq va toza kesish uchun mo'ljallangan professional lobzik. Tezlikni sozlash, mayatnikli harakat va lazer ko'rsatkich bilan jihozlangan.",
    "description_ru":"Профессиональный лобзик для точного и чистого пила. Регулировка скорости, маятниковый ход и лазерный указатель.",
    "capacity_uz":"100 mm yog'och · 720 W","capacity_ru":"Дерево 100 мм · 720 Вт",
    "fuel_uz":"Elektr","fuel_ru":"Электрический","price":200000,
    "image":"https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    "gallery":["https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"],
    "specs":[
      {"label_uz":"Quvvat","label_ru":"Мощность","value":"720 W"},
      {"label_uz":"Maks. kesish (yog'och)","label_ru":"Макс. пропил (дерево)","value":"100 mm"},
      {"label_uz":"Maks. kesish (metall)","label_ru":"Макс. пропил (металл)","value":"10 mm"},
      {"label_uz":"Og'irlik","label_ru":"Вес","value":"2.1 kg"},
      {"label_uz":"Zarba chastotasi","label_ru":"Частота хода","value":"500–3100 min⁻¹"}
    ],
    "available":true,"sort_order":4
  },
  {
    "name_uz":"Doiraviy arra","name_ru":"Циркулярная пила",
    "category_uz":"Kesish","category_ru":"Резка",
    "short_uz":"Yog'och va taxtani tez va aniq kesish uchun professional doiraviy arra.",
    "short_ru":"Профессиональная циркулярная пила для быстрого и точного распила древесины и досок.",
    "description_uz":"Kuchli doiraviy arra — taxta, faner va laminat kesishda a'lo natija beradi. Chuqurlikni sozlash va parallel to'siq bilan ta'minlangan.",
    "description_ru":"Мощная циркулярная пила — отличный результат при распиле досок, фанеры и ламината. Регулировка глубины и параллельный упор.",
    "capacity_uz":"185 mm disk · 1400 W","capacity_ru":"Диск 185 мм · 1400 Вт",
    "fuel_uz":"Elektr","fuel_ru":"Электрический","price":300000,
    "image":"https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    "gallery":["https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"],
    "specs":[
      {"label_uz":"Quvvat","label_ru":"Мощность","value":"1400 W"},
      {"label_uz":"Disk diametri","label_ru":"Диаметр диска","value":"185 mm"},
      {"label_uz":"Maks. kesish chuqurligi","label_ru":"Макс. глубина пропила","value":"65 mm"},
      {"label_uz":"Og'irlik","label_ru":"Вес","value":"4.2 kg"},
      {"label_uz":"Tezlik","label_ru":"Скорость","value":"5500 rpm"}
    ],
    "available":true,"sort_order":5
  },
  {
    "name_uz":"Qurilish feni","name_ru":"Строительный фен",
    "category_uz":"Isitish","category_ru":"Нагрев",
    "short_uz":"Bo'yoqni olib tashlash, plastmassani bukish va qisqaruvchi trubkalar uchun qurilish feni.",
    "short_ru":"Строительный фен для снятия краски, гибки пластика и термоусадки.",
    "description_uz":"Ikki bosqichli harorat sozlash va havo oqimini boshqarish imkoniyati bilan professional qurilish feni. Turli nasadkalar to'plami bilan birga beriladi.",
    "description_ru":"Профессиональный строительный фен с двухступенчатой регулировкой температуры и управлением потоком воздуха. В комплекте набор насадок.",
    "capacity_uz":"600°C maks · 2000 W","capacity_ru":"Макс. 600°C · 2000 Вт",
    "fuel_uz":"Elektr","fuel_ru":"Электрический","price":150000,
    "image":"https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=1200&q=80",
    "gallery":["https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=1200&q=80"],
    "specs":[
      {"label_uz":"Quvvat","label_ru":"Мощность","value":"2000 W"},
      {"label_uz":"Maks. harorat","label_ru":"Макс. температура","value":"600°C"},
      {"label_uz":"Havo oqimi","label_ru":"Поток воздуха","value":"250–500 l/min"},
      {"label_uz":"Og'irlik","label_ru":"Вес","value":"0.8 kg"},
      {"label_uz":"Harorat bosqichlari","label_ru":"Ступени температуры","value":"2"}
    ],
    "available":true,"sort_order":6
  },
  {
    "name_uz":"Elektr randa","name_ru":"Электрический рубанок",
    "category_uz":"Yog'och ishlash","category_ru":"Деревообработка",
    "short_uz":"Yog'ochni tekislash va qalinligini kamaytirish uchun professional elektr randa.",
    "short_ru":"Профессиональный электрический рубанок для выравнивания и уменьшения толщины древесины.",
    "description_uz":"Sifatli elektr randa — eshiklar, derazalar va yog'och konstruktsiyalarni ishlashda ajralmas asbob. Chuqurlikni aniq sozlash va ikki tomonli pichoqlar.",
    "description_ru":"Качественный электрический рубанок — незаменимый инструмент при обработке дверей, окон и деревянных конструкций. Точная регулировка глубины и двусторонние ножи.",
    "capacity_uz":"82 mm kenglik · 750 W","capacity_ru":"Ширина 82 мм · 750 Вт",
    "fuel_uz":"Elektr","fuel_ru":"Электрический","price":200000,
    "image":"https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
    "gallery":["https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80"],
    "specs":[
      {"label_uz":"Quvvat","label_ru":"Мощность","value":"750 W"},
      {"label_uz":"Ishlov kengligi","label_ru":"Ширина обработки","value":"82 mm"},
      {"label_uz":"Maks. chuqurlik","label_ru":"Макс. глубина","value":"3 mm"},
      {"label_uz":"Og'irlik","label_ru":"Вес","value":"3.4 kg"},
      {"label_uz":"Tezlik","label_ru":"Скорость","value":"16,000 rpm"}
    ],
    "available":true,"sort_order":7
  },
  {
    "name_uz":"Shurupyort (akkumulyatorli)","name_ru":"Шуруповёрт (аккумуляторный)",
    "category_uz":"Mahkamlash","category_ru":"Крепёж",
    "short_uz":"Vintlarni burash va kichik teshiklarni ochish uchun qulay akkumulyatorli shurupyort.",
    "short_ru":"Удобный аккумуляторный шуруповёрт для закручивания винтов и сверления небольших отверстий.",
    "description_uz":"Yengil va kuchli akkumulyatorli shurupyort — uy va ofis ta'mirida eng ko'p ishlatiladigan asbob. Tez zaryadlanish, moment sozlash va LED yoritgich.",
    "description_ru":"Лёгкий и мощный аккумуляторный шуруповёрт — самый востребованный инструмент в ремонте дома и офиса. Быстрая зарядка, регулировка момента и LED-подсветка.",
    "capacity_uz":"18 V · 45 Nm","capacity_ru":"18 В · 45 Нм",
    "fuel_uz":"Akkumulyator","fuel_ru":"Аккумулятор","price":200000,
    "image":"https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80",
    "gallery":["https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80"],
    "specs":[
      {"label_uz":"Kuchlanish","label_ru":"Напряжение","value":"18 V"},
      {"label_uz":"Maks. moment","label_ru":"Макс. момент","value":"45 Nm"},
      {"label_uz":"Batareya sig'imi","label_ru":"Ёмкость батареи","value":"2.0 Ah"},
      {"label_uz":"Og'irlik","label_ru":"Вес","value":"1.5 kg"},
      {"label_uz":"Patron diametri","label_ru":"Диаметр патрона","value":"10 mm"}
    ],
    "available":true,"sort_order":8
  }
]
$seed$)
as x(
  name_uz text, name_ru text, category_uz text, category_ru text,
  short_uz text, short_ru text, description_uz text, description_ru text,
  capacity_uz text, capacity_ru text, fuel_uz text, fuel_ru text,
  price numeric, image text, gallery text[], specs jsonb,
  available boolean, sort_order integer
)
where not exists (select 1 from public.equipment);
