import HeroSection from '@/components/HeroSection';
import ContactForm from '@/components/ContactForm';
import styles from './contact.module.css';

export default function ContactPage() {
    return (
        <>
            <HeroSection
                title="Book an Audition"
                subtitle="Schedule a private listening session at our London showroom."
                imageSrc="/images/cambridge.png" // Reusing image
                height="medium"
            />

            <section className={styles.section}>
                <div className={styles.container}>
                    <div className={styles.grid}>

                        <div className={styles.infoColumn}>
                            <h2 className={styles.heading}>Get in Touch</h2>
                            <p className={styles.text}>
                                We prefer to speak with our clients directly to understand their unique acoustical needs and musical preferences. Please reach out to schedule an appointment.
                            </p>

                            <div className={styles.contactDetails}>
                                <div className={styles.detailItem}>
                                    <strong className={styles.detailLabel}>London Showroom & Office</strong>
                                    <span className={styles.detailValue}>
                                        1290 Fanshawe Park Rd West<br />
                                        London, Ontario<br />
                                        N6H 5L3
                                    </span>
                                </div>
                                <div className={styles.detailItem}>
                                    <strong className={styles.detailLabel}>Email</strong>
                                    <span className={styles.detailValue}>concierge@soundford.co.uk</span>
                                </div>
                                <div className={styles.detailItem}>
                                    <strong className={styles.detailLabel}>Phone</strong>
                                    <span className={styles.detailValue}>+44 193 722-8130</span>
                                </div>
                                <div className={styles.detailItem}>
                                    <strong className={styles.detailLabel}>Hours</strong>
                                    <span className={styles.detailValue}>Tue - Sat: 10:00 - 18:00<br />Sun - Mon: By Appointment Only</span>
                                </div>
                            </div>
                        </div>

                        <div className={styles.formColumn}>
                            <div className={`${styles.formWrapper} glass-panel`}>
                                <h3 className={styles.formTitle}>Request an Appointment</h3>
                                <ContactForm />
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}
