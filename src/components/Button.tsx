import React from 'react';
import Link from 'next/link';
import styles from './Button.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline';
    href?: string;
    children: React.ReactNode;
}

export default function Button({ variant = 'primary', href, children, className, ...props }: ButtonProps) {
    const btnClass = `${styles.button} ${styles[variant]} ${className || ''}`;

    if (href) {
        return (
            <Link href={href} className={btnClass}>
                {children}
            </Link>
        );
    }

    return (
        <button className={btnClass} {...props}>
            {children}
        </button>
    );
}
