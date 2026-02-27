import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
    try {
        const { name, email, interest, message } = await request.json();

        // Validate the input
        if (!name || !email || !message) {
            return NextResponse.json(
                { error: 'Name, email, and message are required.' },
                { status: 400 }
            );
        }

        // Configure the SMTP transporter
        // Note: These environment variables must be set up in the hosting environment (e.g. Vercel, xneelo)
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'localhost',
            port: Number(process.env.SMTP_PORT) || 587,
            secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        const mailOptions = {
            from: process.env.SMTP_USER || 'noreply@soundford.co.uk', // sender address
            to: 'concierge@soundford.co.uk', // list of receivers
            replyTo: email,
            subject: `New Audition Request from ${name} - ${interest}`,
            text: `Name: ${name}\nEmail: ${email}\nInterest: ${interest}\n\nMessage:\n${message}`,
            html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Primary Interest:</strong> ${interest}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
        };

        // If SMTP_USER is not configured, we'll log the success to the console instead to avoid failing locally
        if (!process.env.SMTP_USER) {
            console.log('No SMTP configuration found. Simulating email send:', mailOptions);
            return NextResponse.json({ message: 'Email simulated (SMTP not configured)' }, { status: 200 });
        }

        await transporter.sendMail(mailOptions);
        return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });

    } catch (error) {
        console.error('Error sending email:', error);
        return NextResponse.json(
            { error: 'Failed to send email. Please try again later.' },
            { status: 500 }
        );
    }
}
