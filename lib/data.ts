// Site-wide static assets that are NOT products.
// Equipment/products come exclusively from the Supabase backend
// (see lib/EquipmentContext.tsx and app/api/equipment).

export const statValues: { value: number; suffix: string }[] = [
  { value: 500, suffix: "+" },
  { value: 150, suffix: "+" },
  { value: 300, suffix: "+" },
  { value: 10, suffix: "+" },
];

export const galleryImages: { src: string; span?: string }[] = [
  {
    src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1517089152318-42ec560349c0?auto=format&fit=crop&w=1000&q=80",
    span: "md:col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=800&q=80",
  },
];

export const testimonialMeta: { avatar: string; rating: number }[] = [
  {
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
  {
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
  {
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
  {
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
];

export const company = {
  name: "LUCK IDEAL",
  phone: "+998 93 903 86 44",
  phoneHref: "+998939038644",
  telegram: "https://t.me/Megaprokatuz",
  telegramHandle: "@Megaprokatuz",
  email: "rentals@luckideal.uz",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.0!2d69.24!3d41.31!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sTashkent!5e0!3m2!1sen!2s!4v1700000000000",
};
