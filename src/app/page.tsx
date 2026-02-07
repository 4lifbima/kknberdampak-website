"use client";

import { useScrollAnimations } from "@/hooks/useScrollAnimations";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Programs from "@/components/Programs";
import Impact from "@/components/Impact";
import Testimonials from "@/components/Testimonials";
import Team from "@/components/Team";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  useScrollAnimations();

  return (
    <main>
      <Hero />
      <About />
      <Programs />
      <Impact />
      <Testimonials />
      <Team />
      <CTA />
      <Footer />
    </main>
  );
}
