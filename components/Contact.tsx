"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { company } from "@/lib/data";
import { useLanguage } from "@/lib/LanguageContext";
import { useEquipment } from "@/lib/EquipmentContext";

export default function Contact() {
  const { t, lang } = useLanguage();
  const { rows } = useEquipment();
  const [sent, setSent] = useState(false);

  const contactItems = [
    {
      icon: Phone,
      label: t.contact.phone,
      value: company.phone,
      href: `tel:${company.phoneHref}`,
    },
    {
      icon: Send,
      label: t.contact.telegram,
      value: company.telegramHandle,
      href: company.telegram,
    },
    {
      icon: Mail,
      label: t.contact.email,
      value: company.email,
      href: `mailto:${company.email}`,
    },
    {
      icon: MapPin,
      label: t.contact.address,
      value: t.contact.addressValue,
      href: "#contact",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="section-padding relative bg-navy-950">
      <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-orange-600/10 blur-[120px]" />
      <div className="container-max relative">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={
            <>
              {t.contact.titleLead}{" "}
              <span className="text-gradient-orange">
                {t.contact.titleAccent}
              </span>
            </>
          }
          description={t.contact.description}
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Left: contact info + map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === t.contact.telegram ? "_blank" : undefined}
                  rel={
                    item.label === t.contact.telegram
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex items-start gap-3 rounded-2xl border border-white/10 bg-navy-900/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400 transition-transform group-hover:scale-110">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {item.label}
                    </div>
                    <div className="mt-0.5 break-words text-sm font-medium text-white">
                      {item.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Map */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 grayscale-[0.2]">
              <iframe
                src={company.mapEmbed}
                title={t.contact.mapTitle}
                width="100%"
                height="280"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-navy-900/60 p-7 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field
                label={t.contact.nameLabel}
                name="name"
                placeholder={t.contact.namePlaceholder}
              />
              <Field
                label={t.contact.phoneLabel}
                name="phone"
                type="tel"
                placeholder={t.contact.phonePlaceholder}
              />
            </div>
            <Field
              label={t.contact.emailLabel}
              name="email"
              type="email"
              placeholder={t.contact.emailPlaceholder}
            />
            <div className="flex flex-col gap-2">
              <label
                htmlFor="equipment"
                className="text-sm font-medium text-slate-300"
              >
                {t.contact.equipmentLabel}
              </label>
              <select
                id="equipment"
                name="equipment"
                className="rounded-xl border border-white/10 bg-navy-950/80 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-orange-500/60"
                defaultValue=""
              >
                <option value="" disabled>
                  {t.contact.equipmentPlaceholder}
                </option>
                {(rows ?? []).map((r) => (
                  <option key={r.id}>
                    {lang === "uz" ? r.name_uz : r.name_ru}
                  </option>
                ))}
                <option>{t.contact.equipmentOther}</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="text-sm font-medium text-slate-300"
              >
                {t.contact.messageLabel}
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder={t.contact.messagePlaceholder}
                className="resize-none rounded-xl border border-white/10 bg-navy-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-orange-500/60"
              />
            </div>

            <button type="submit" className="btn-primary w-full">
              {sent ? (
                <>
                  <CheckCircle2 className="h-4.5 w-4.5" />
                  {t.contact.sent}
                </>
              ) : (
                <>
                  <Send className="h-4.5 w-4.5" />
                  {t.contact.send}
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-medium text-slate-300">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="rounded-xl border border-white/10 bg-navy-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-orange-500/60"
      />
    </div>
  );
}
