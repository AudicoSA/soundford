import React from 'react';
import Image from 'next/image';
import styles from './HeroSection.module.css';
import Button from './Button';

interface HeroSectionProps {
    title: string;
    subtitle: string;
    imageSrc: string;
    ctaText?: string;
    ctaLink?: string;
    height?: 'full' | 'medium' | 'small';
}

export default function HeroSection({
    title,
    subtitle,
    imageSrc,
    ctaText,
    ctaLink,
    height = 'full'
}: HeroSectionProps) {
    return (
        <section className={`${styles.hero} ${styles[height]}`}>
            <div className={styles.imageContainer}>
                <Image
                    src={imageSrc}
                    alt={title}
                    fill
                    priority
                    className={styles.image}
                    sizes="100vw"
                />
                <div className={styles.overlay}></div>
            </div>

            <div className={`${styles.content} animate-fade-in`}>
                <div className={styles.textContent}>
                    <h1 className={`${styles.title} title-gradient`}>{title}</h1>
                    <p className={styles.subtitle}>{subtitle}</p>

                    {ctaText && ctaLink && (
                        <div className={styles.cta}>
                            <Button href={ctaLink} variant="primary">
                                {ctaText}
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
