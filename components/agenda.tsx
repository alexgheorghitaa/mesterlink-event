import {TextEffect} from "@/components/motion-primitives/text-effect";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import {transitionVariants} from "@/lib/utils";
import {AnimatedGroup} from "@/components/motion-primitives/animated-group";
import {Button} from "@/components/ui/button";

export default function Agenda() {
    return (
        <section id="agenda" className="scroll-py-16 py-16 md:scroll-py-32 md:py-32">
            <div className="mx-auto max-w-5xl px-6">
                <div className="grid gap-y-12 px-2 lg:grid-cols-[1fr_auto]">
                    <div className="text-center lg:text-left">
                        <TextEffect
                            triggerOnView
                            preset="fade-in-blur"
                            speedSegment={0.3}
                            as="h2"
                            className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                            Agenda
                        </TextEffect>
                    </div>

                    <AnimatedGroup
                        triggerOnView
                        variants={{
                            container: {
                                visible: {
                                    transition: {
                                        staggerChildren: 0.05,
                                        delayChildren: 0.75,
                                    },
                                },
                            },
                            ...transitionVariants,
                        }}
                        className="divide-y divide-dashed sm:mx-auto sm:max-w-lg lg:mx-0"
                    >
                        <div className="pb-6">
                            <div className="font-medium space-x-2">
                                <span className='text-muted-foreground font-mono text-sm'>09:30</span>
                                <span className="font-semibold">Înregistrare & Cafea</span>
                            </div>
                            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">Primești badge-ul personalizat, cafea și un kit de bun venit MesterLink.</p>
                        </div>
                        <div className="py-6">
                            <div className="font-medium space-x-2">
                                <span className='text-muted-foreground font-mono text-sm'>10:00</span>
                                <span className="font-semibold">Prezentarea Platformei</span>
                            </div>
                            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">Demo live al MesterLink — verificarea meșterilor, sistemul de credite, chat-ul real-time și căutarea geografică.</p>
                        </div>
                        <div className="py-6">
                            <div className="font-medium space-x-2">
                                <span className='text-muted-foreground font-mono text-sm'>11:30</span>
                                <span className="font-semibold">Panel: Viitorul Construcțiilor</span>
                            </div>
                            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">Discuție cu meșteri verificați, proprietari de firme și experți din industrie despre digitalizare.</p>
                        </div>
                        <div className="py-6">
                            <div className="font-medium space-x-2">
                                <span className='text-muted-foreground font-mono text-sm'>13:00</span>
                                <span className="font-semibold">Networking & Premii</span>
                            </div>
                            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">Tombola cu premii, credite gratuite pentru primii 100 de utilizatori și oportunități de parteneriat.</p>
                        </div>
                    </AnimatedGroup>
                </div>

                {/* Bottom bar — logo + location + CTA (matches original template) */}
                <div className="mt-12 flex items-center justify-between border-t border-dashed pt-6">
                    <div className="flex items-center gap-3">
                        <Image
                            src="/mesterlink-logo-white.svg"
                            alt="MesterLink"
                            width={110}
                            height={20}
                            className="h-4 w-auto opacity-70"
                        />
                        <span className="text-xs font-mono text-muted-foreground tracking-wider">·  Chișinău</span>
                    </div>
                    <Button
                        asChild
                        variant="outline"
                        size="sm">
                        <Link href="#register">
                            <span>Rezervă Loc</span>
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
