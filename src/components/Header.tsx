import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <Link href="/">
                        SOUNDFORD
                    </Link>
                </div>

                <nav className={styles.nav}>
                    <Link href="/brands" className={styles.navLink}>Brands</Link>
                    <Link href="/about" className={styles.navLink}>Our Philosophy</Link>
                    <Link href="/contact" className={styles.navLink}>Contact</Link>
                </nav>
            </div>
        </header>
    );
}
