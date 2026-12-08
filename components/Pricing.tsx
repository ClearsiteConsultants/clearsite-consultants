'use client';

import { ArrowRight, CircleCheck, LaptopMinimal, PanelsTopLeft, RefreshCw, Settings, Star } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { handleAnchorClick } from "@/lib/utils";
import home from "./homepage.module.css";
import lower from "./homepage-lower.module.css";

const prices = {
  basicWebsite: {
    setup: 500,
    monthly: 10,
    annual: 100,
  },
  featureRichWebsite: {
    setup: 2000,
    monthly: 20,
    annual: 200,
  },
  consulting: {
    hourly: 100,
  },
  websiteRefresher: {
    base: 200,
  },
} as const;

const mainTiers = [
  {
    name: "Starter Website",
    icon: LaptopMinimal,
    tagline: "Get online fast",
    setupFee: prices.basicWebsite.setup,
    monthly: prices.basicWebsite.monthly,
    annual: prices.basicWebsite.annual,
    features: [
      "Professional, mobile-friendly website",
      "Up to 5 pages",
      "Contact form included",
      "Hosting & domain guidance",
      "Ongoing maintenance & updates",
    ],
    highlighted: true,
  },
  {
    name: "Feature-Rich Website / App",
    icon: PanelsTopLeft,
    tagline: "Grow your business online",
    setupFee: prices.featureRichWebsite.setup,
    monthly: prices.featureRichWebsite.monthly,
    annual: prices.featureRichWebsite.annual,
    features: [
      "Everything in Starter Website, scoped to your needs during a free consultation",
      "Up to 100 pages",
      "Priority maintenance & support",
    ],
    addons: [
      "Blog posting & live content updates",
      "E-commerce & secure checkout",
      "Online scheduling / booking",
      "Customer tracking & accounts",
      "Payment processing integration",
      "Custom functionality & integrations",
    ],
    addonsLabel: "Common add-ons include:",
    highlighted: false,
  },
];

const additionalServices = [
  {
    name: "Custom & Advanced Consulting",
    icon: Settings,
    price: `$${prices.consulting.hourly} / hour`,
    note: "Initial consultation is free",
    description:
      "Expert guidance on AI, automation, integrations, and complex technology challenges. Scope and hours quoted during your free initial consult.",
  },
  {
    name: "Website Content Refresher",
    icon: RefreshCw,
    price: `$${prices.websiteRefresher.base} base fee`,
    note: "Additional work quoted upon review",
    description:
      "Already a client? We'll add new content, update copy, swap images, and keep your site fresh. Additional scope is reviewed and quoted transparently.",
  },
];

export default function Pricing() {
  const pathname = usePathname();

  return (
    <section id="pricing" className={lower.pricing} aria-labelledby="pricing-title">
      <div className={home.container}>
        <div className={home.sectionIntro}>
          <h2 id="pricing-title">Pricing</h2>
          <p className={lower.introCopy}>
            Compare our website plans. All projects start with a <strong>free initial consultation</strong>.
          </p>
        </div>

        <div className={lower.offerGrid}>
          {mainTiers.map((tier) => (
            <article
              key={tier.name}
              className={`${home.cardSurface} ${home.cardWaves} ${lower.offerCard}`}
              data-featured={tier.highlighted ? "true" : undefined}
            >
              <header className={lower.planHeader}>
                <div className={home.cardIcon}><tier.icon aria-hidden="true" /></div>
                <div className={lower.planHeading}>
                  <h3>{tier.name}</h3>
                  <p>{tier.tagline}</p>
                </div>
                {tier.highlighted && (
                  <span className={lower.featuredBadge}>
                    <Star size={13} fill="currentColor" aria-hidden="true" /> Most Popular
                  </span>
                )}
              </header>

              <div className={lower.planPrice}>
                <p className={lower.setupPrice}>
                  <span className={lower.setupPriceLabel}>Starting at</span>{" "}
                  <strong>${tier.setupFee.toLocaleString()}</strong> <span>one-time setup</span>
                </p>
                <p className={lower.maintenancePrice}>
                  <strong>Maintenance</strong>
                  <span>${tier.monthly}/mo or ${tier.annual}/yr</span>
                </p>
              </div>

              <ul className={lower.planFeatures}>
                {tier.features.map((feature) => (
                  <li key={feature}>
                    <CircleCheck size={18} aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              {tier.addons && (
                <div className={lower.addons}>
                  <p>{tier.addonsLabel}</p>
                  <ul>
                    {tier.addons.map((addon) => <li key={addon}>{addon}</li>)}
                  </ul>
                </div>
              )}

              <Link
                href="/#contact"
                onClick={(event) => handleAnchorClick(event, "contact", pathname)}
                className={`${home.action} ${tier.highlighted ? home.primaryAction : home.outlineAction} ${lower.offerAction}`}
                aria-label={`Get a Free Quote for ${tier.name}`}
              >
                Get a Free Quote <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <section className={lower.additionalServices} aria-labelledby="additional-services-title">
          <div className={home.sectionIntro}>
            <h3 id="additional-services-title">Additional Services</h3>
            <p>One-time or a la carte options for specific needs</p>
          </div>

          <div className={lower.offerGrid}>
            {additionalServices.map((service) => (
              <article
                key={service.name}
                className={`${home.cardSurface} ${home.cardWaves} ${lower.offerCard}`}
              >
                <header className={lower.planHeader}>
                  <div className={home.cardIcon}><service.icon aria-hidden="true" /></div>
                  <div className={lower.planHeading}>
                    <h4>{service.name}</h4>
                    <p>{service.note}</p>
                  </div>
                </header>
                <p className={lower.servicePrice}>{service.price}</p>
                <p className={lower.serviceDescription}>{service.description}</p>
                <Link
                  href="/#contact"
                  onClick={(event) => handleAnchorClick(event, "contact", pathname)}
                  className={`${home.action} ${home.outlineAction} ${lower.offerAction}`}
                  aria-label={`Book a Free Consult for ${service.name}`}
                >
                  Book a Free Consult <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
