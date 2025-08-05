"use client"
import { motion } from "framer-motion";
import Header from "@/Component/Header/Header";
import Hero from "@/Component/Hero/Hero";
import About from "@/Component/About/About";
import Skills from "@/Component/Skills/Skills";
import Portfolio from "@/Component/Portfolio/Portfolio";
import Contact from "@/Component/Contact/Contact";
import Footer from "@/Component/Footer/Footer";


export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -100 }} // Slide in from left
      animate={{ opacity: 1, x: 0 }} // Animate to normal position
      transition={{ duration: 1.6, ease: "easeOut" }} // Slow effect
    >
      <Header />
      <Hero />
      <About />
      <Skills />
      <Portfolio />
      <Contact />
      <Footer />
    </motion.div>
  );
}
