import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import './globals.css';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-sans'
});

const playfairDisplay = Playfair_Display({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-serif'
});

export const metadata: Metadata = {
    title: 'Dubai Mall | Interactive Sales Deck',
    description:
        'A cinematic full-stack sales deck for a destination-scale mall, built to pitch tenants, sponsors, and event partners.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${playfairDisplay.variable} font-sans`}>
                {children}
                <Toaster />
            </body>
        </html>
    );
}
