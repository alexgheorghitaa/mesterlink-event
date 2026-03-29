import React from "react"
import type {Metadata} from 'next'
import {Geist_Mono, Sora} from 'next/font/google'
import './globals.css'
import Dither from "@/components/Dither";
import FooterSection from "@/components/footer";
import {HeroHeader} from "@/components/header";

const sora = Sora({
    subsets: ["latin", "latin-ext"],
    variable: '--font-sans',
    display: 'swap',
    weight: ['300', '400', '500', '600', '700'],
});

const geistMono = Geist_Mono({
    subsets: ["latin"],
    variable: '--font-mono',
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'MesterLink Launch — Construim Viitorul Digital al Moldovei | Chișinău, 15 Iulie 2026',
    description: 'Lansarea oficială MesterLink — prima platformă de meșteri verificați din Moldova. Networking, demo live, credite gratuite și premii. Locuri limitate!',
    metadataBase: new URL('https://event.mesterlink.md'),
    openGraph: {
        title: 'MesterLink Launch — Construim Viitorul',
        description: 'Lansarea oficială MesterLink. Prima platformă de meșteri verificați din Moldova. 15 Iulie 2026, Chișinău.',
        siteName: 'MesterLink Launch',
        locale: 'ro_MD',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'MesterLink Launch — Construim Viitorul',
        description: 'Lansarea oficială MesterLink. Prima platformă de meșteri verificați din Moldova.',
        creator: '@mesterlink',
    },
    icons: {
        icon: [
            {
                url: '/icon-light-32x32.png',
                media: '(prefers-color-scheme: light)',
            },
            {
                url: '/icon-dark-32x32.png',
                media: '(prefers-color-scheme: dark)',
            },
            {
                url: '/icon.svg',
                type: 'image/svg+xml',
            },
        ],
        apple: '/apple-icon.png',
    },
}

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="ro" className={`dark ${sora.variable} ${geistMono.variable}`}>
        <body className="font-sans antialiased">
        <div className='absolute w-full h-dvh max-h-155 sm:max-h-115 md:max-h-125 lg:max-h-190 xl:max-h-195'>
            <Dither
                waveColor={[0.0, 0.56, 0.63]}
                disableAnimation={false}
                enableMouseInteraction
                mouseRadius={0.3}
                colorNum={4}
                pixelSize={2}
                waveAmplitude={0.3}
                waveFrequency={3}
                waveSpeed={0.05}
            />
        </div>
        <HeroHeader/>
        {children}
        <FooterSection/>
        </body>
        </html>
    )
}
