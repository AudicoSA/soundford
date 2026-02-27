'use client';

import React, { useState } from 'react';
import Button from './Button';
import styles from '@/app/contact/contact.module.css';

export default function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('idle');

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            interest: formData.get('interest'),
            message: formData.get('message'),
        };

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const result = await response.json();
                throw new Error(result.error || 'Failed to submit the form');
            }

            setSubmitStatus('success');
            (e.target as HTMLFormElement).reset();
        } catch (error: any) {
            console.error('Submission error:', error);
            setSubmitStatus('error');
            setErrorMessage(error.message || 'An unexpected error occurred. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            {submitStatus === 'success' && (
                <div style={{ padding: '1rem', backgroundColor: 'rgba(76, 175, 80, 0.1)', border: '1px solid #4CAF50', color: '#4CAF50', borderRadius: '4px', marginBottom: '1rem' }}>
                    Thank you! Your request has been sent successfully. Our concierge will be in touch shortly.
                </div>
            )}

            {submitStatus === 'error' && (
                <div style={{ padding: '1rem', backgroundColor: 'rgba(244, 67, 54, 0.1)', border: '1px solid #F44336', color: '#F44336', borderRadius: '4px', marginBottom: '1rem' }}>
                    {errorMessage}
                </div>
            )}

            <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.label}>Full Name</label>
                <input type="text" id="name" name="name" className={styles.input} placeholder="John Doe" required />
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>Email Address</label>
                <input type="email" id="email" name="email" className={styles.input} placeholder="john@example.com" required />
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="interest" className={styles.label}>Primary Interest</label>
                <select id="interest" name="interest" className={styles.input} required>
                    <option value="dali">Dali Loudspeakers</option>
                    <option value="cambridge">Cambridge Audio Electronics</option>
                    <option value="system">Full System Consultation</option>
                    <option value="other">Other</option>
                </select>
            </div>

            <div className={styles.formGroup}>
                <label htmlFor="message" className={styles.label}>Message</label>
                <textarea id="message" name="message" className={styles.textarea} placeholder="Tell us about your current system or what you'd like to experience..." rows={4} required></textarea>
            </div>

            <Button type="submit" variant="primary" className={styles.submitBtn} disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Request'}
            </Button>
        </form>
    );
}
