import { ChevronLeft, ChevronRight, LockKeyhole, Mountain } from "lucide-react";
import Image from "next/image";
import styles from "./homepage.module.css";

export default function PixletBanner() {
  return (
    <section id="pixlet" className={styles.pixletSection} aria-labelledby="pixlet-title">
      <div className={`${styles.container} ${styles.pixletBanner}`}>
        <div>
          <p className={styles.pixletEyebrow}>Coming Soon from Clearsite</p>
          <h2 id="pixlet-title" className={styles.pixletTitle}>
            Meet Pixlet. <span>Build your own website.</span>
          </h2>
          <p className={styles.pixletDescription}>
            Describe your idea and see it come to life in a website preview.
          </p>
        </div>

        <figure className={styles.pixletExample}>
          <figcaption className={styles.pixletPrompt}>
            <span className="sr-only">Example website preview. Prompt: </span>
            “Build a website for my mobile detailing business.”
          </figcaption>
          <div className={styles.pixletPreview}>
            <div className={styles.pixletPreviewBar} aria-hidden="true">
              <span className={styles.pixletWindowDots} />
              <span className={styles.pixletBrowserArrows}>
                <ChevronLeft size={13} />
                <ChevronRight size={13} />
              </span>
              <span className={styles.pixletBrowserAddress}>
                <LockKeyhole size={10} />
                summitautodetail.example
              </span>
            </div>
            <div className={styles.pixletPreviewHeader}>
              <p className={styles.pixletPreviewBrand}>
                <Mountain size={22} aria-hidden="true" />
                Summit Auto Detail
              </p>
              <ul className={styles.pixletPreviewNav} aria-hidden="true">
                <li>Services</li>
                <li>About</li>
                <li>Gallery</li>
                <li>Contact</li>
              </ul>
            </div>
            <div className={styles.pixletPreviewHero}>
              <Image
                src="/pixlet-detailing-preview.webp"
                alt=""
                fill
                sizes="(min-width: 1420px) 590px, (min-width: 900px) 44vw, 86vw"
              />
              <div>
                <p>A showroom shine at your doorstep.</p>
                <span className={styles.pixletPreviewAction} aria-hidden="true">View services</span>
              </div>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
