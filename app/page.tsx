"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EquipmentShowcase from "@/components/EquipmentShowcase";
import WhyChooseUs from "@/components/WhyChooseUs";
import Statistics from "@/components/Statistics";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingTelegram from "@/components/FloatingTelegram";
import { EquipmentProvider } from "@/lib/EquipmentContext";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <LoadingScreen onComplete={() => setLoaded(true)} />

      {/* Content is always rendered (good for SEO); it fades in once the
          loading screen finishes its exit animation. */}
      <EquipmentProvider>
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: loaded ? 1 : 0 }}
          transition={{ duration: 0.6 }}
        >
          <Navbar />
          <Hero />
          <EquipmentShowcase />
          <WhyChooseUs />
          <Statistics />
          <Process />
          <Testimonials />
          <Gallery />
          <CTA />
          <Contact />
          <Footer />
          <FloatingTelegram />
        </motion.main>
      </EquipmentProvider>
    </>
  );
}
