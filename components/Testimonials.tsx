"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { testimonialMeta } from "@/lib/data";
import { useLanguage } from "@/lib/LanguageContext";

export default function Testimonials() {
  const { t } = useLanguage();
  const items = t.testimonials.items;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const paginate = useCallback(
    (dir: number) => {
      setDirection(dir);
      setIndex((prev) => (prev + dir + items.length) % items.length);
    },
    [items.length]
  );

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 6000);
    return () => clearInterval(timer);
  }, [paginate]);

  const active = items[index];
  const meta = testimonialMeta[index];

  return (
    <section className="section-padding relative overflow-hidden bg-navy-900">
      <div className="pointer-events-none absolute right-10 top-10 h-72 w-72 rounded-full bg-orange-600/10 blur-[120px]" />
      <div className="container-max relative">
        <SectionHeading
          eyebrow={t.testimonials.eyebrow}
          title={
            <>
              {t.testimonials.titleLead}{" "}
              <span className="text-gradient-orange">
                {t.testimonials.titleAccent}
              </span>
            </>
          }
          description={t.testimonials.description}
        />

        <div className="relative mx-auto mt-14 max-w-3xl">
          <Quote className="absolute -left-2 -top-6 h-16 w-16 text-orange-500/20" />

          <div className="relative min-h-[280px] sm:min-h-[240px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="glass-strong rounded-3xl p-8 sm:p-10"
              >
                <div className="flex gap-1">
                  {Array.from({ length: meta.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-orange-500 text-orange-500"
                    />
                  ))}
                </div>

                <blockquote className="mt-5 text-lg leading-relaxed text-slate-100 sm:text-xl">
                  “{active.quote}”
                </blockquote>

                <div className="mt-7 flex items-center gap-4">
                  <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-orange-500/40">
                    <Image
                      src={meta.avatar}
                      alt={active.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-display font-bold text-white">
                      {active.name}
                    </div>
                    <div className="text-sm text-slate-400">{active.role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => paginate(-1)}
              aria-label="Previous"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-orange-500/40 hover:bg-orange-500/10"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  aria-label={`Go to ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-8 bg-orange-500"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => paginate(1)}
              aria-label="Next"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-orange-500/40 hover:bg-orange-500/10"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
