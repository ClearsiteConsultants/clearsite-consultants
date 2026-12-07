"use client";

import { ArrowRight, Layers, Users, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { handleAnchorClick } from "@/lib/utils";
import styles from "./homepage.module.css";

const benefits = [
  { label: "Fast Delivery", icon: Zap },
  { label: "Scalable Solutions", icon: Layers },
  { label: "Personal Support", icon: Users },
];

export default function Hero() {
  const pathname = usePathname();

  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <div className={`${styles.container} ${styles.heroLayout}`}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>Custom Technology Solutions</p>
          <h1 id="home-title" className={styles.heroTitle}>
            Custom Technology <span>at Fair Prices</span>
          </h1>
          <p className={styles.heroDescription}>
            Websites, automations, and custom applications built to streamline
            your business, save time, and create real growth.
          </p>
          <div className={styles.heroActions}>
            <Link
              className={`${styles.action} ${styles.primaryAction}`}
              href="/#contact"
              onClick={(event) => handleAnchorClick(event, "contact", pathname)}
            >
              Book a Free Consult <ArrowRight size={20} aria-hidden="true" />
            </Link>
            <Link
              className={`${styles.action} ${styles.outlineAction}`}
              href="/#pricing"
              onClick={(event) => handleAnchorClick(event, "pricing", pathname)}
            >
              View Pricing
            </Link>
          </div>
          <ul className={styles.heroBenefits}>
            {benefits.map(({ label, icon: Icon }) => (
              <li key={label}>
                <Icon size={28} aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.heroPhoto}>
        <Image
          src="/clearsite-homepage-hero.webp"
          alt=""
          fill
          sizes="(min-width: 900px) 58vw, 100vw"
          preload
        />
      </div>
      <div className={styles.heroWave} aria-hidden="true">
        <span />
        <span />
      </div>
    </section>
  );
}
