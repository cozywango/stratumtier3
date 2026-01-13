"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    const navLinks = [
        { name: "Expertise", href: "/expertise" },
        { name: "Team", href: "/team" },
        { name: "Results", href: "/results" },
        { name: "Client Portal", href: "#" },
    ]

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-md">
            <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-2xl font-serif font-bold tracking-tight text-white hover:opacity-90 transition-opacity">
                    Stratum.
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <div className="flex gap-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                    <Button
                        asChild
                        className="bg-white text-zinc-950 hover:bg-zinc-200"
                    >
                        <Link href="/contact">Book Consultation</Link>
                    </Button>
                </div>

                {/* Mobile Nav */}
                <Sheet open={isOpen} onOpenChange={setIsOpen}>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon" className="md:hidden text-zinc-400 hover:text-white">
                            <Menu className="h-6 w-6" />
                            <span className="sr-only">Toggle menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-[300px] border-zinc-800 bg-zinc-950 p-6">
                        <div className="flex flex-col gap-8 mt-8">
                            <Link
                                href="/"
                                className="text-2xl font-serif font-bold text-white mb-4"
                                onClick={() => setIsOpen(false)}
                            >
                                Stratum.
                            </Link>
                            <div className="flex flex-col gap-4">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        className="text-lg font-medium text-zinc-400 hover:text-white transition-colors"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </div>
                            <Button
                                asChild
                                className="w-full bg-white text-zinc-950 hover:bg-zinc-200"
                            >
                                <Link href="/contact" onClick={() => setIsOpen(false)}>Book Consultation</Link>
                            </Button>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </nav>
    )
}
