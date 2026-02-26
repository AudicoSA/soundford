import HeroSection from '@/components/HeroSection';
import styles from './about.module.css';

export default function AboutPage() {
    return (
        <>
            <HeroSection
                title="Our Philosophy"
                subtitle="We don't sell audio equipment. We curate emotional experiences."
                imageSrc="/images/hero.png" // Reusing hero
                height="medium"
            />

            <section className={styles.section}>
                <div className={styles.container}>
                    <div className={styles.content}>
                        <h2 className={styles.heading}>The Pursuit of Perfection</h2>
                        <div className={styles.textBlock}>
                            <p>
                                Soundford was born from a simple thesis: the profound emotional impact of music is too frequently lost in average translation. When you listen to your favorite artist, you should hear the intake of breath, the resonance of the wooden studio floor, and the microscopic details that make music alive.
                            </p>
                            <p>
                                Our London-based showroom does not carry everything. Instead, we have spent decades critically listening, measuring, and experiencing the finest equipment the world has to offer. We have chosen to partner exclusively with brands that represent the absolute pinnacle of audio engineering—brands that prioritize acoustic truth over marketing specifications.
                            </p>
                        </div>

                        <div className={styles.statsGrid}>
                            <div className={styles.statBox}>
                                <span className={styles.statNumber}>15+</span>
                                <span className={styles.statLabel}>Years of Expertise</span>
                            </div>
                            <div className={styles.statBox}>
                                <span className={styles.statNumber}>Bespoke</span>
                                <span className={styles.statLabel}>Acoustic Tuning</span>
                            </div>
                            <div className={styles.statBox}>
                                <span className={styles.statNumber}>100%</span>
                                <span className={styles.statLabel}>European Excellence</span>
                            </div>
                        </div>

                        <h2 className={styles.heading}>The Showroom Experience</h2>
                        <div className={styles.textBlock}>
                            <p>
                                Buying high-end audio without listening is like buying abstract art blindfolded. We invite you to our acoustically treated listening rooms in London to experience these systems for yourself. Bring your favorite records, or stream your favorite high-resolution digital files.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
