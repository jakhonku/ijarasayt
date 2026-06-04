"use client";

import { motion } from "framer-motion";
import { Search, FileText, CalendarCheck, Truck } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { useLanguage } from "@/lib/LanguageContext";

const icons = [Search, FileText, CalendarCheck, Truck];

export default function Process() {
  const { t } = useLanguage();

  return (
    <section id="process" className="section-padding relative bg-navy-950">
      <div className="container-max relative">
        <SectionHeading
          eyebrow={t.process.eyebrow}
          title={
            <>
              {t.process.titleLead}{" "}
              <span className="text-gradient-orange">
                {t.process.titleAccent}
              </span>
            </>
          }
          description={t.process.description}
        />

        <div className="relative mt-16">
          {/* Connector line (desktop) */}
          <div className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent lg:block" />

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map((step, i) => {
              const Icon = icons[i];
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="relative flex flex-col items-center text-center"
                >
                  {/* Icon node */}
                  <div className="relative z-10 flex h-[72px] w-[72px] items-center justify-center">
                    <div className="flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-orange-500/30 bg-navy-900 shadow-xl">
                      <Icon className="h-8 w-8 text-orange-400" />
                    </div>
                    <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-600 font-display text-xs font-bold text-white shadow-lg">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
