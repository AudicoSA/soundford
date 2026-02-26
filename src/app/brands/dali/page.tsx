import HeroSection from '@/components/HeroSection';
import Image from 'next/image';
import styles from './dali.module.css';

export default function DaliPage() {
    return (
        <>
            <HeroSection
                title="Dali Loudspeakers"
                subtitle="In Admiration of Music. Designed, developed and produced in Denmark."
                imageSrc="/images/dali.png"
                height="full"
            />

            <section className={styles.storySection}>
                <div className={styles.container}>
                    <div className={styles.splitLayout}>
                        <div className={styles.textContent}>
                            <h2 className={styles.heading}>The DALI Sound</h2>
                            <p className={styles.paragraph}>
                                Since 1983, DALI (Danish Audiophile Loudspeaker Industries) has been driven by a raw passion for music and its honest reproduction in the domestic environment.
                            </p>
                            <p className={styles.paragraph}>
                                At the core of every DALI speaker is the unique wood fibre cone technology. By using a mix of fine grain paper pulp infused with wood fibre, the cones become stiff, light, and unevenly structured, dramatically reducing surface resonance for an incredibly transparent sound.
                            </p>
                        </div>
                        <div className={styles.imageBox}>
                            <Image
                                src="/images/dali.png"
                                alt="DALI Wood Fibre Cone"
                                fill
                                className={styles.image}
                            />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
