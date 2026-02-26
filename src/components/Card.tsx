import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Card.module.css';

interface CardProps {
    title: string;
    description: string;
    imageSrc: string;
    href: string;
}

export default function Card({ title, description, imageSrc, href }: CardProps) {
    return (
        <Link href={href} className={styles.card}>
            <div className={styles.imageWrapper}>
                <Image
                    src={imageSrc}
                    alt={title}
                    fill
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className={styles.overlay}></div>
            </div>
            <div className={styles.content}>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.description}>{description}</p>
                <span className={styles.linkText}>Explore Category</span>
            </div>
        </Link>
    );
}
