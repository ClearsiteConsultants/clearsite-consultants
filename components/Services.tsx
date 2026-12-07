"use client";

import { ArrowRight, LaptopMinimal, Settings, Smartphone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, type RefObject } from "react";
import { handleAnchorClick } from "@/lib/utils";
import styles from "./homepage.module.css";

const services = [
  {
    icon: WebsiteIcon,
    title: "Web Development",
    description: "Professional websites and web applications with clean design, strong performance, and SEO best practices.",
  },
  {
    icon: GearIcon,
    title: "AI Automation",
    description: "Automate tasks, improve efficiency, and connect your tools with smart, custom workflows.",
  },
  {
    icon: AppIcon,
    title: "App Development",
    description: "Custom mobile and desktop applications that streamline operations and scale with your business.",
  },
];

function WebsiteIcon() {
  return (
    <LaptopMinimal aria-hidden="true">
      <g fill="currentColor" stroke="none">
        <rect className={styles.websiteHeader} x="6" y="6.7" width="12" height="2.1" rx="0.7" />
        <rect className={styles.websiteBlock} x="6" y="10.2" width="5.1" height="3.8" rx="0.6" />
        <rect className={styles.websiteBlock} x="12.5" y="10.2" width="5.5" height="3.8" rx="0.6" />
      </g>
    </LaptopMinimal>
  );
}

function GearIcon() {
  return (
    <span className={styles.serviceGear} data-service-gear aria-hidden="true">
      <Settings />
    </span>
  );
}

function AppIcon() {
  const screenClip = useId();

  return (
    <Smartphone aria-hidden="true">
      <defs>
        <clipPath id={screenClip}>
          <rect x="6.2" y="3.2" width="11.6" height="13.4" rx="1.1" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${screenClip})`}>
        <g className={styles.appPanel}>
          <rect x="7.2" y="5" width="9.6" height="10.8" rx="1.6" fill="currentColor" stroke="none" />
          <path
            className={styles.appCheck}
            d="m9.5 10.5 1.7 1.7 3.4-3.6"
            pathLength={1}
            stroke="white"
            strokeWidth="1.55"
          />
        </g>
      </g>
    </Smartphone>
  );
}

const GEAR_TURN_MS = 18_000;
const GEAR_SPEED_CHANGE_MS = 480;
const GEAR_ACTIVE_SPEED = 2;

function useServiceMotion(sectionRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const section = sectionRef.current;
    const gear = section?.querySelector<HTMLElement>("[data-service-gear]");
    const gearCard = gear?.closest<HTMLElement>("[data-service-card]");
    if (!section || !gear || !gearCard) return;

    const cards = section.querySelectorAll<HTMLElement>("[data-service-card]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const visible = new Set<HTMLElement>();
    let spin: Animation | undefined;
    let speedFrame = 0;
    let speed = 1;
    let pointerOverGear = false;
    let gearFocused = false;

    function easeSpeed(targetSpeed: number) {
      cancelAnimationFrame(speedFrame);
      if (!spin || speed === targetSpeed) return;

      const animation = spin;
      const initialSpeed = speed;
      const startedAt = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - startedAt) / GEAR_SPEED_CHANGE_MS, 1);
        const eased = progress * progress * (3 - 2 * progress);
        speed = initialSpeed + (targetSpeed - initialSpeed) * eased;
        // Changing the rate preserves the current angle, unlike replacing the animation.
        animation.updatePlaybackRate(speed);
        if (progress < 1) speedFrame = requestAnimationFrame(step);
      };

      speedFrame = requestAnimationFrame(step);
    }

    const syncSpeed = () => easeSpeed(pointerOverGear || gearFocused ? GEAR_ACTIVE_SPEED : 1);

    const updateVisibleCards = () => {
      if (reduced.matches) return;

      if (hover.matches) {
        if (visible.has(gearCard)) {
          if (!spin) spin = makeSpin(gear, Infinity);
          else if (spin.playState === "paused") spin.play();
          syncSpeed();
        } else {
          spin?.pause();
        }
        return;
      }

      for (const card of visible) {
        if (card.hasAttribute("data-play-on-entry")) continue;
        card.setAttribute("data-play-on-entry", "");
        if (card === gearCard) {
          spin = makeSpin(gear, 1);
          syncSpeed();
        }
      }
    };

    const refreshInputMode = () => {
      cancelAnimationFrame(speedFrame);
      spin?.cancel();
      spin = undefined;
      speed = 1;
      pointerOverGear = hover.matches && gearCard.matches(":hover");
      updateVisibleCards();
    };

    const onPointerEnter = (event: PointerEvent) => {
      if (!hover.matches || event.pointerType === "touch") return;
      pointerOverGear = true;
      syncSpeed();
    };

    const onPointerLeave = () => {
      pointerOverGear = false;
      syncSpeed();
    };

    const onFocus = (event: FocusEvent) => {
      gearFocused = event.target instanceof Element && event.target.matches(":focus-visible");
      syncSpeed();
    };

    const onBlur = () => {
      gearFocused = false;
      syncSpeed();
    };

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const card = entry.target as HTMLElement;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) visible.add(card);
        else visible.delete(card);
      }
      updateVisibleCards();
    }, { threshold: 0.35 });

    cards.forEach((card) => observer.observe(card));
    gearCard.addEventListener("pointerenter", onPointerEnter);
    gearCard.addEventListener("pointerleave", onPointerLeave);
    gearCard.addEventListener("focusin", onFocus);
    gearCard.addEventListener("focusout", onBlur);
    reduced.addEventListener("change", refreshInputMode);
    hover.addEventListener("change", refreshInputMode);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(speedFrame);
      spin?.cancel();
      cards.forEach((card) => card.removeAttribute("data-play-on-entry"));
      gearCard.removeEventListener("pointerenter", onPointerEnter);
      gearCard.removeEventListener("pointerleave", onPointerLeave);
      gearCard.removeEventListener("focusin", onFocus);
      gearCard.removeEventListener("focusout", onBlur);
      reduced.removeEventListener("change", refreshInputMode);
      hover.removeEventListener("change", refreshInputMode);
    };
  }, [sectionRef]);
}

function makeSpin(gear: HTMLElement, iterations: number) {
  return gear.animate(
    [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
    { duration: GEAR_TURN_MS, iterations, easing: "linear", fill: "both" },
  );
}

export default function Services() {
  const pathname = usePathname();
  const sectionRef = useRef<HTMLElement>(null);
  useServiceMotion(sectionRef);

  return (
    <section ref={sectionRef} id="services" className={styles.services} aria-labelledby="services-title">
      <div className={styles.container}>
        <div className={styles.sectionIntro}>
          <p className={styles.eyebrow}>Our Services</p>
          <h2 id="services-title">Solutions Built for Your Business</h2>
          <p>Practical, reliable technology designed around your goals.</p>
        </div>
        <ul className={styles.servicesGrid}>
          {services.map(({ icon: Icon, title, description }) => (
            <li key={title} data-service-card className={`${styles.serviceCard} ${styles.cardSurface} ${styles.cardWaves}`}>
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
