"use client";

import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  ArrowUp,
} from "lucide-react";
import { company } from "@/lib/data";
import { useLanguage } from "@/lib/LanguageContext";
import { useEquipment } from "@/lib/EquipmentContext";

const socials = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

export default function Footer() {
  const { t, lang } = useLanguage();
  const { rows } = useEquipment();

  const quickLinks = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.equipment, href: "#equipment" },
    { label: t.nav.why, href: "#why-us" },
    { label: t.nav.process, href: "#process" },
    { label: t.nav.gallery, href: "#gallery" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy-950">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[size:50px_50px] opacity-20" />

      <div className="container-max relative px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 font-display text-base font-extrabold text-white">
                LI
              </div>
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                LUCK <span className="text-orange-500">IDEAL</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              {t.footer.about}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-orange-400"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.quickLinks}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-orange-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Equipment */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.equipment}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {(rows ?? []).slice(0, 6).map((r) => (
                <li key={r.id}>
                  <a
                    href="#equipment"
                    className="text-sm text-slate-400 transition-colors hover:text-orange-400"
                  >
                    {lang === "uz" ? r.name_uz : r.name_ru}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.contact}
            </h4>
            <ul className="mt-4 space-y-3.5">
              <li>
                <a
                  href={`tel:${company.phoneHref}`}
                  className="flex items-start gap-3 text-sm text-slate-400 transition-colors hover:text-orange-400"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="flex items-start gap-3 text-sm text-slate-400 transition-colors hover:text-orange-400"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                {t.footer.addressValue}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} LUCK IDEAL. {t.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-sm text-slate-500 transition-colors hover:text-orange-400"
            >
              {t.footer.privacy}
            </a>
            <a
              href="#"
              className="text-sm text-slate-500 transition-colors hover:text-orange-400"
            >
              {t.footer.terms}
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500 text-white transition-transform hover:-translate-y-0.5"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
