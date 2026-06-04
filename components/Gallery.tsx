"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { galleryImages } from "@/lib/data";
import { useLanguage } from "@/lib/LanguageContext";

export default function Gallery() {
  const { t } = useLanguage();

  return (
    <section id="gallery" className="section-padding relative bg-navy-950">
      <div className="container-max relative">
        <SectionHeading
          eyebrow={t.gallery.eyebrow}
          title={
            <>
              {t.gallery.titleLead}{" "}
              <span className="text-gradient-orange">
                {t.gallery.titleAccent}
              </span>
            </>
          }
          description={t.gallery.description}
        />

        <div className="mt-14 grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-4">
          {galleryImages.map((img, i) => {
            const title = t.gallery.titles[i];
            return (
              <motion.figure
                key={i}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className={`group relative overflow-hidden rounded-2xl ${
                  img.span ?? ""
                }`}
              >
                <Image
                  src={img.src}
                  alt={title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />

                <div className="absolute inset-0 flex translate-y-3 flex-col justify-end p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-white">
                    <Plus className="h-5 w-5" />
                  </span>
                </div>

                <figcaption className="absolute bottom-0 left-0 p-5 font-display text-sm font-bold text-white sm:text-base">
                  {title}
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
