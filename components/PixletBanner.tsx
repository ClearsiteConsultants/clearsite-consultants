import Image from "next/image";
import styles from "./homepage.module.css";

export default function PixletBanner() {
  return (
    <section id="pixlet" className={styles.pixletSection} aria-labelledby="pixlet-title">
      <div className={`${styles.container} ${styles.pixletBanner}`}>
        <header className={styles.pixletAnnouncement}>
          <h2 id="pixlet-title" className={styles.pixletTitle}>
            <a className={styles.pixletLink} href="https://pixlet.me/">
              Pixlet.me <span aria-hidden="true">↗</span>
            </a>
          </h2>
          <p className={styles.pixletDescription}>
            Describe your business. Pixlet builds the preview.
          </p>
          <span className={styles.pixletBadge}>Coming soon</span>
        </header>

        <figure className={styles.pixletExample}>
          <div className={styles.pixletPreview}>
            <Image
              src="/pixlet-bakery-croissants.webp"
              alt="Golden croissants on a bakery counter"
              fill
              sizes="(min-width: 1416px) 1280px, (min-width: 426px) 91vw, calc(100vw - 2.5rem)"
            />
            <div className={styles.pixletBakeryCopy}>
              <p>Sunday Crumb</p>
              <h3>Fresh from the oven.</h3>
            </div>
          </div>
          <figcaption className={styles.pixletPrompt}>
            <span className={styles.pixletPromptLabel}>
              <span aria-hidden="true">✦</span> The prompt
            </span>
            <span>Build a website for my neighborhood bakery.</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
