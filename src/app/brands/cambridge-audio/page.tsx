import HeroSection from '@/components/HeroSection';
import Image from 'next/image';
import styles from '../dali/dali.module.css'; // Reusing similar layout css for simplicity

export default function CambridgePage() {
    return (
        <>
            <HeroSection
                title="Cambridge Audio"
                subtitle="The Great British Sound. Nothing added, nothing taken away."
                imageSrc="/images/cambridge.png"
                height="full"
            />

            <section className={styles.storySection}>
                <div className={styles.container}>
                    <div className={styles.splitLayout}>
                        <div className={styles.imageBox}>
                            <Image
                                src="/images/cambridge.png"
                                alt="Cambridge Audio Amplifier"
                                fill
                                className={styles.image}
                            />
                        </div>
                        <div className={styles.textContent}>
                            <h2 className={styles.heading}>Unadulterated Audio</h2>
                            <p className={styles.paragraph}>
                                Since 1968, Cambridge Audio has been driven by a simple belief: that music should sound exactly as it did when it was recorded in the studio. No more, no less.
                            </p>
                            <p className={styles.paragraph}>
                                Every piece of equipment is designed in London by a team of music lovers. The result is pure, breathtaking audio that reveals detail in your favorite tracks you never knew existed.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
