import HeroSection from '@/components/HeroSection';
import Card from '@/components/Card';
import styles from './brands.module.css';

export default function Brands() {
    return (
        <>
            <HeroSection
                title="Our Brands"
                subtitle="A handpicked selection of the most revered names in high-fidelity audio engineering."
                imageSrc="/images/hero.png" // Reusing hero for now, in a real scenario this might be a wall of equipment
                height="medium"
            />

            <section className={styles.section}>
                <div className={styles.container}>
                    <div className={styles.grid}>
                        <Card
                            title="Dali"
                            description="Danish Audiophile Loudspeaker Industries. Masterpieces of acoustic engineering from Denmark, delivering an honest and natural sound."
                            imageSrc="/images/dali.png"
                            href="/brands/dali"
                        />
                        <Card
                            title="Cambridge Audio"
                            description="For those who listen. Delivering the 'Great British Sound'—pure, unadulterated audio that leaves nothing out and adds nothing in."
                            imageSrc="/images/cambridge.png"
                            href="/brands/cambridge-audio"
                        />
                        <Card
                            title="Naim Audio"
                            description="British engineering excellence. Experience rhythm, pace, and timing like never before with ultimate musicality."
                            imageSrc="/images/cambridge.png" // Placeholder
                            href="/brands"
                        />
                        <Card
                            title="Bowers & Wilkins"
                            description="The world's most advanced acoustic technology, delivering breathtaking audio performance that reveals the true sound of your music."
                            imageSrc="/images/dali.png" // Placeholder
                            href="/brands"
                        />
                    </div>
                </div>
            </section>
        </>
    );
}
