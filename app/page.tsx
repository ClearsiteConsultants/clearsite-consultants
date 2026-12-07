import { Suspense } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import PixletBanner from "@/components/PixletBanner";
import WhyUs from "@/components/WhyUs";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import styles from "@/components/homepage.module.css";
import lower from "@/components/homepage-lower.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <Header />
      <main>
        <Hero />
        <Services />
        <PixletBanner />
        <WhyUs />
        <Pricing />
        <Suspense fallback={null}>
          <Contact />
        </Suspense>
      </main>
      <Footer className={lower.footer} />
    </div>
  );
}
