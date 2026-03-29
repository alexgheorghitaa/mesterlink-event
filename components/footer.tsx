import Link from 'next/link'
import Image from 'next/image'
import React from "react";

const links = [
    {
        title: 'MesterLink',
        href: 'https://mesterlink.md/',
    },
    {
        title: 'Devino Meșter',
        href: 'https://mesterlink.md/devino-mester',
    },
    {
        title: 'Despre Noi',
        href: 'https://mesterlink.md/despre',
    },
    {
        title: 'Contact',
        href: 'https://mesterlink.md/contact',
    },
]

export default function FooterSection() {
    return (
        <footer className="py-16 md:py-32">
            <div className="mx-auto max-w-5xl px-6">
                <Link
                    href="/"
                    aria-label="go home"
                    className="mx-auto block w-fit">
                    <Image
                        src="/mesterlink-mark-white.svg"
                        alt="MesterLink"
                        width={32}
                        height={32}
                        className="h-7 w-auto opacity-80"
                    />
                </Link>

                <div className="my-8 flex flex-wrap justify-center gap-6 text-sm">
                    {links.map((link, index) => (
                        <Link
                            key={index}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-foreground block duration-150">
                            <span>{link.title}</span>
                        </Link>
                    ))}
                </div>
                <span className="text-muted-foreground block text-center text-xs font-mono tracking-wider">&copy; 2026 MesterLink — Marketplace de meșteri verificați din Moldova</span>
            </div>
        </footer>
    )
}
