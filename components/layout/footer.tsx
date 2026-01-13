import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Footer() {
    return (
        <footer className="bg-zinc-950 border-t border-white/10 pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                {/* Pre-footer Call to Action */}
                <div className="flex flex-col items-center text-center mb-16 space-y-6">
                    <h2 className="text-3xl md:text-4xl font-serif font-medium text-white">
                        Ready to scale? <br className="hidden md:block" />
                        <span className="text-zinc-400">Secure your strategy session.</span>
                    </h2>
                    <Button
                        size="lg"
                        className="h-12 px-8 text-base bg-white text-zinc-950 hover:bg-zinc-200"
                    >
                        Open Calendar
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-t border-white/5 pt-12">
                    <div className="space-y-4">
                        <h3 className="text-lg font-serif font-bold text-white">Stratum.</h3>
                        <p className="text-sm text-zinc-400 max-w-xs">
                            Data-driven strategies for scalable growth. Helping market leaders navigate uncertainty.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-medium text-white mb-4">Advisory</h4>
                        <ul className="space-y-2 text-sm text-zinc-400">
                            <li><Link href="#" className="hover:text-white transition-colors">Digital Transformation</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Operations Audit</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Growth & Expansion</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Risk Management</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-medium text-white mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-zinc-400">
                            <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Our Team</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Career</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-medium text-white mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-zinc-400">
                            <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Client Portal</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs text-zinc-500">
                    <p>&copy; {new Date().getFullYear()} Stratum Consulting Partners. All rights reserved.</p>
                    <p className="mt-2">Powered by secure, high-availability enterprise hosting.</p>
                </div>
            </div>
        </footer>
    )
}
