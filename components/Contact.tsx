'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useSearchParams } from "next/navigation";
import home from "./homepage.module.css";
import lower from "./homepage-lower.module.css";
import {
  applyClientProfilePrefill,
  applyMessagePrefill,
  buildMissingPaymentUrlMessage,
  type ContactFieldValues,
  type ContactTouchedState,
} from "@/lib/contact-prefill";

const contactInfo = [
  {
    icon: MapPin,
    label: "Location",
    value: "Eagle Mountain, UT (Remote Available)"
  },
  {
    icon: Phone,
    label: "Phone",
    value: "801-709-1872",
    href: "tel:+18017091872"
  },
  {
    icon: Mail,
    label: "Email",
    value: "developersclearsite@gmail.com",
    href: "mailto:developersclearsite@gmail.com"
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "24 hours or less"
  }
];

export default function Contact() {
  const searchParams = useSearchParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formValues, setFormValues] = useState<ContactFieldValues>({
    name: "",
    email: "",
    business_name: "",
    message: "",
  });
  const [touched, setTouched] = useState<ContactTouchedState>({
    name: false,
    email: false,
    business_name: false,
    message: false,
  });
  const touchedRef = useRef(touched);
  const { toast } = useToast();

  const contactContext = searchParams.get("contactContext");
  const invoiceId = searchParams.get("invoiceId");
  const qboDocNumber = searchParams.get("qboDocNumber");

  const missingPaymentUrlMessage = useMemo(() => {
    return buildMissingPaymentUrlMessage({
      contactContext,
      invoiceId,
      qboDocNumber,
    });
  }, [contactContext, invoiceId, qboDocNumber]);

  useEffect(() => {
    touchedRef.current = touched;
  }, [touched]);

  useEffect(() => {
    if (!missingPaymentUrlMessage) return;

    setFormValues((previous) => applyMessagePrefill(previous, touchedRef.current, missingPaymentUrlMessage));
  }, [missingPaymentUrlMessage]);

  useEffect(() => {
    if (contactContext !== "missing-qbo-payment-url") return;

    let isCancelled = false;

    const hydrateClientProfile = async () => {
      try {
        const response = await fetch("/api/clients/me", { cache: "no-store" });
        if (!response.ok) return;

        const data = (await response.json()) as {
          email?: string | null;
          company_name?: string | null;
          first_name?: string | null;
          last_name?: string | null;
        };

        if (isCancelled) return;

        setFormValues((previous) => applyClientProfilePrefill(previous, touchedRef.current, data));
      } catch {
        // Fail silently for public/unauthenticated users.
      }
    };

    hydrateClientProfile();

    return () => {
      isCancelled = true;
    };
  }, [contactContext]);

  const handleFieldChange = (field: "name" | "email" | "business_name" | "message", value: string) => {
    setTouched((previous) => ({ ...previous, [field]: true }));
    setFormValues((previous) => ({ ...previous, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      businessName: formData.get('business_name'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      toast({
        title: "Message sent!",
        description: "We'll get back to you within 24 hours.",
      });

      setFormValues({
        name: "",
        email: "",
        business_name: "",
        message: "",
      });
      setTouched({
        name: false,
        email: false,
        business_name: false,
        message: false,
      });
      setIsSubmitted(true);
    } catch {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again or call us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className={lower.contact} aria-labelledby="contact-title">
      <div className={home.container}>
        <div className={home.sectionIntro}>
          <h2 id="contact-title">Start Your Project</h2>
          <p className={lower.introCopy}>
            Let us know what you’d like to build. We’ll get back to you within 24 hours.
          </p>
        </div>

        <div className={lower.contactGrid}>
          <div className={`${home.cardSurface} ${lower.contactCard}`}>
            <h3>Send Us a Message</h3>
            <form onSubmit={handleSubmit} className={lower.contactForm}>
              <div className={lower.fieldPair}>
                <label htmlFor="contact-name">
                  Name
                  <Input
                    id="contact-name"
                    name="name"
                    placeholder="Your name"
                    autoComplete="name"
                    className={lower.contactField}
                    value={formValues.name}
                    onChange={(event) => handleFieldChange("name", event.target.value)}
                    required
                  />
                </label>
                <label htmlFor="contact-email">
                  Email
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    autoComplete="email"
                    className={lower.contactField}
                    value={formValues.email}
                    onChange={(event) => handleFieldChange("email", event.target.value)}
                    required
                  />
                </label>
              </div>
              <label htmlFor="contact-business">
                Business Name
                <Input
                  id="contact-business"
                  name="business_name"
                  placeholder="Your company name"
                  autoComplete="organization"
                  className={lower.contactField}
                  value={formValues.business_name}
                  onChange={(event) => handleFieldChange("business_name", event.target.value)}
                />
              </label>
              <label htmlFor="contact-message">
                Message
                <Textarea
                  id="contact-message"
                  name="message"
                  placeholder="What would you like to make easier for your customers or your team?"
                  rows={4}
                  className={lower.contactField}
                  value={formValues.message}
                  onChange={(event) => handleFieldChange("message", event.target.value)}
                  required
                />
              </label>
              <Button
                type="submit"
                className={`${home.action} ${home.primaryAction} ${lower.contactSubmit}`}
                disabled={isSubmitting || isSubmitted}
              >
                {isSubmitting ? "Sending..." : isSubmitted ? "Message Sent" : "Send Message"}
              </Button>
            </form>
          </div>

          <ul className={lower.contactDetails} aria-label="Contact details">
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <li key={label}>
                <span className={home.cardIcon}><Icon aria-hidden="true" /></span>
                <div>
                  <p className={lower.contactLabel}>{label}</p>
                  {href ? <a href={href}>{value}</a> : <p>{value}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
