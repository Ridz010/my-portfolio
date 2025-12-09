"use client";

import About from "@/sections/About";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";
import Header from "@/sections/Header";
import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";
import TechStack from "@/sections/TechStack";

export default function Home() {
  return (
    <>
      <div className="relative overflow-hidden">
        {/* BACKGROUND OVERLAY */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          {/* Gradient soft */}
          <div className="absolute -top-40 -left-40 w-[350px] h-[350px] bg-purple-300/30 rounded-full blur-3xl" />
          <div className="absolute top-20 -right-40 w-[300px] h-[300px] bg-blue-300/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[450px] h-[450px] bg-pink-300/20 rounded-full blur-[120px]" />

          {/* Noise subtle */}
          <div className="absolute inset-0 opacity-[0.05] mix-blend-overlay bg-[url('/noise.png')]"></div>
        </div>

        {/* CONTENT */}
        <Header />
        <Hero id="home" />
        <About id="about" />
        <TechStack id="techstack" />
        <Projects id="projects" />
        <Contact id="contact" />
        <Footer />
      </div>
    </>
  );
}
