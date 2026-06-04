"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import { company } from "@/lib/data";
import { useLanguage } from "@/lib/LanguageContext";

export default function CTA() {
  const { t } = useLanguage();
  return (
    <section className="section-padding bg-navy-900">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] border border-orange-500/20 p-10 sm:p-14 lg:p-16"
        >
          {/* Background */}
          <div className="absolute inset-0 -z-10">
            <Image
              src="https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1920&q=80"
              alt="Heavy machinery on a construction site"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-orange-950/70" />
            <div className="absolute inset-0 bg-grid-pattern bg-[size:50px_50px] opacity-20" />
          </div>

          <div className="pointer-events-none absolute -right-10 -top-10 h-60 w-60 rounded-full bg-orange-600/30 blur-[100px]" />

          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-orange-300">
              {t.cta.badge}
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl text-balance">
              {t.cta.titleLead}{" "}
              <span className="text-gradient-orange">{t.cta.titleAccent}</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg text-slate-300">
              {t.cta.description}
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href={`tel:${company.phoneHref}`} className="btn-primary group">
                <Phone className="h-4.5 w-4.5" />
                {t.cta.callNow}
              </a>
              <a href="#contact" className="btn-secondary group">
                {t.cta.request}
                <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
