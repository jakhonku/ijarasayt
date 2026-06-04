"use client";

import { motion } from "framer-motion";
import {
  Wrench,
  BadgeDollarSign,
  Truck,
  ShieldCheck,
  Headphones,
  Users,
} from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { useLanguage } from "@/lib/LanguageContext";

const icons = [Wrench, BadgeDollarSign, Truck, ShieldCheck, Headphones, Users];

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section
      id="why-us"
      className="section-padding relative overflow-hidden bg-navy-900"
    >
      <div className="pointer-events-none absolute left-0 top-0 h-80 w-80 rounded-full bg-orange-600/10 blur-[120px]" />
      <div className="container-max relative">
        <SectionHeading
          eyebrow={t.why.eyebrow}
          title={
            <>
              {t.why.titleLead}{" "}
              <span className="text-gradient-orange">{t.why.titleAccent}</span>
            </>
          }
          description={t.why.description}
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.why.features.map((feature, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-navy-950/50 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-500/40"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-600/0 blur-2xl transition-all duration-500 group-hover:bg-orange-600/20" />

                <div className="relative">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-600/10 text-orange-400 ring-1 ring-orange-500/20 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-orange-500 to-orange-600 transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
