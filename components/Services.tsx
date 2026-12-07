"use client";

import { ArrowRight, LaptopMinimal, Settings, Smartphone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { handleAnchorClick } from "@/lib/utils";
import styles from "./homepage.module.css";

const services = [
  {
    icon: LaptopMinimal,
    title: "Web Development",
    description: "Professional websites and web applications with clean design, strong performance, and SEO best practices.",
  },
  {
    icon: Settings,
    title: "AI Automation",
    description: "Automate tasks, improve efficiency, and connect your tools with smart, custom workflows.",
  },
  {
    icon: Smartphone,
    title: "App Development",
    description: "Custom mobile and desktop applications that streamline operations and scale with your business.",
  },
];

export default function Services() {
  const pathname = usePathname();

  return (
    <section id="services" className={styles.services} aria-labelledby="services-title">
      <div className={styles.container}>
        <div className={styles.sectionIntro}>
          <p className={styles.eyebrow}>Our Services</p>
          <h2 id="services-title">Solutions Built for Your Business</h2>
          <p>Practical, reliable technology designed around your goals.</p>
        </div>
        <ul className={styles.servicesGrid}>
          {services.map(({ icon: Icon, title, description }) => (
            <li key={title} className={`${styles.serviceCard} ${styles.cardSurface} ${styles.cardWaves}`}>
              <div className={`${styles.cardIcon} ${styles.serviceIcon}`}><Icon aria-hidden="true" /></div>
              <div className={styles.serviceCopy}>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <Link
                className={styles.serviceLink}
                href="/#contact"
                aria-label={`Ask about ${title}`}
                onClick={(event) => handleAnchorClick(event, "contact", pathname)}
              >
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
