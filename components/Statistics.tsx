"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AnimatedCounter from "./ui/AnimatedCounter";
import { statValues } from "@/lib/data";
import { useLanguage } from "@/lib/LanguageContext";

export default function Statistics() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden py-20 md:py-24">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80"
          alt="Construction site skyline"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-navy-950/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-orange-950/40 to-navy-950/60" />
      </div>

      <div className="container-max relative px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {statValues.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass flex flex-col items-center rounded-2xl px-4 py-7 text-center sm:py-9"
            >
              <div className="font-display text-4xl font-extrabold text-white sm:text-5xl">
                <span className="text-gradient-orange">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </span>
              </div>
              <div className="mt-2 text-sm font-medium text-slate-300 sm:text-base">
                {t.stats.labels[i]}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
