import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.column}>
                    <h3 className={styles.logo}>SOUNDFORD</h3>
                    <p className={styles.text}>
                        Curators of the finest British and European high-end audio equipment.
                        Experience sound as it was meant to be heard.
                    </p>
                    <div className={styles.contactInfo}>
                        <p className={styles.text}>Tel: +44 193 722-8130</p>
                        <p className={styles.text}>
                            1290 Fanshawe Park Rd West<br />
                            London<br />
                            Ontario<br />
                            N6H 5L3
                        </p>
                    </div>
                </div>

                <div className={styles.column}>
                    <h4 className={styles.heading}>Featured Brands</h4>
                    <ul className={styles.list}>
                        <li><Link href="/brands/dali">Dali</Link></li>
                        <li><Link href="/brands/cambridge-audio">Cambridge Audio</Link></li>
                    </ul>
                </div>

                <div className={styles.column}>
                    <h4 className={styles.heading}>Explore</h4>
                    <ul className={styles.list}>
                        <li><Link href="/about">Philosophy</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                        <li><Link href="/book">Book an Audition</Link></li>
                    </ul>
                </div>
            </div>

            <div className={styles.bottom}>
                <div className={styles.container}>
                    <p>&copy; {new Date().getFullYear()} Soundford Audio. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
