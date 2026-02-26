import HeroSection from '@/components/HeroSection';
import Card from '@/components/Card';
import Button from '@/components/Button';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      <HeroSection
        title="Experience True Fidelity"
        subtitle="Soundford is the premier destination for the world's most luxurious British and European audio masterpieces. Elevate your listening experience."
        imageSrc="/images/hero.png"
        ctaText="Explore Collection"
        ctaLink="#featured"
      />

      <section id="featured" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Featured Brands</h2>
            <p className={styles.sectionSubtitle}>Curated excellence from legendary European manufacturers</p>
          </div>

          <div className={styles.grid}>
            <Card
              title="Dali"
              description="Danish Audiophile Loudspeaker Industries. Rooted in a deep passion for music and a constant pursuit of perfect sound reproduction since 1983."
              imageSrc="/images/dali.png"
              href="/brands/dali"
            />
            <Card
              title="Cambridge Audio"
              description="Great British Sound. Stripping away the unnecessary to leave nothing but pure, unadulterated audio excellence."
              imageSrc="/images/cambridge.png"
              href="/brands/cambridge-audio"
            />
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.philosophySection}`}>
        <div className={`${styles.container} ${styles.philosophyContainer}`}>
          <div className={styles.philosophyContent}>
            <h2 className={styles.philosophyTitle}>Our Philosophy</h2>
            <h3 className={styles.philosophySubtitle}>Sound as the Artist Intended</h3>
            <div className={styles.philosophyText}>
              <p>
                At Soundford, we believe that music is not just to be heard, but to be felt.
                Our selection of high-end audio equipment is meticulously curated to provide
                the most transparent, emotional, and authentic listening experience possible.
              </p>
              <p>
                We do not sell specifications; we sell the emotional connection to your favorite music.
                Every amplifier, speaker, and streamer in our showcase has been chosen for its unique
                ability to bring you closer to the original performance.
              </p>
            </div>
            <div className={styles.philosophyActions}>
              <Button href="/about" variant="primary">Learn More</Button>
              <Button href="/contact" variant="outline">Book an Audition</Button>
            </div>
          </div>
          <div className={styles.philosophyImageDecoration}>
            <div className={`${styles.glassPanel} glass-panel`}>
              <div className={styles.circleGraph}></div>
              <div className={styles.linesDecoration}>
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
