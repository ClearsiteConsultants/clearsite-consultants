"use client";

import { ArrowRight, CalendarDays, Check } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { handleAnchorClick } from "@/lib/utils";
import styles from "./homepage.module.css";

const benefits = [
  "Custom solutions, not generic templates",
  "Transparent, fair pricing",
  "A trusted, personal partnership",
];

export default function WhyUs() {
  const pathname = usePathname();

  return (
    <section id="why-us" className={styles.whyUs} aria-labelledby="why-us-title">
      <div className={`${styles.container} ${styles.whyUsLayout}`}>
        <div>
          <h2 id="why-us-title">Why Choose Clearsite?</h2>
          <ul className={styles.whyUsBenefits}>
            {benefits.map((benefit) => (
              <li key={benefit}>
                <span><Check size={16} strokeWidth={3} aria-hidden="true" /></span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.consult}>
          <CalendarDays className={styles.consultIcon} aria-hidden="true" />
          <div>
            <h3>Let’s Build Something Together</h3>
            <p>Tell us about your goals and we’ll create a technology solution that fits your business.</p>
            <Link
              className={`${styles.action} ${styles.inverseAction}`}
              href="/#contact"
              onClick={(event) => handleAnchorClick(event, "contact", pathname)}
            >
              Book a Free Consult <ArrowRight size={19} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
      <div className={styles.whyUsWave} aria-hidden="true" />
    </section>
  );
}
