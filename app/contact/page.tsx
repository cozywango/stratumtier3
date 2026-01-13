import { Button } from "@/components/ui/button"
import { Mail, MapPin } from "lucide-react"

export default function ContactPage() {
    return (
        <div className="min-h-screen flex flex-col md:flex-row pt-16">
            {/* Left Column: Contact Info */}
            <div className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center bg-zinc-950/80 backdrop-blur-sm relative border-r border-white/5">
                <div className="max-w-md space-y-12 animate-in fade-in slide-in-from-left-8 duration-700">
                    <div>
                        <h1 className="text-5xl md:text-6xl font-serif text-white mb-6">
                            Ready to scale?
                        </h1>
                        <p className="text-xl text-zinc-400 font-light">
                            Secure your strategy session. Let's discuss how Stratum can architect your next growth phase.
                        </p>
                    </div>

                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-zinc-900 rounded-full text-white border border-white/10">
                                <Mail className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-medium text-white">Email Us</h3>
                                <p className="text-zinc-500">partners@stratum.com</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-zinc-900 rounded-full text-white border border-white/10">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-medium text-white">Visit HQ</h3>
                                <p className="text-zinc-500">Stratum House, Westlands<br />Nairobi, Kenya</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Column: Calendly Embed */}
            <div className="w-full md:w-1/2 bg-zinc-900/50 relative flex items-center justify-center min-h-[500px]">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

                {/* Placeholder for Calendly */}
                <div className="w-full h-full max-h-[800px] flex items-center justify-center p-8">
                    <div className="w-full max-w-md bg-zinc-950 border border-white/10 p-8 rounded-lg shadow-2xl text-center space-y-6">
                        <div className="w-16 h-16 bg-blue-900/20 text-blue-400 rounded-full flex items-center justify-center mx-auto">
                            <span className="font-serif text-2xl">C</span>
                        </div>
                        <h3 className="text-white text-xl">Schedule Discovery Call</h3>
                        <p className="text-zinc-500 text-sm">Select a time conveniently via our secure scheduler.</p>
                        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12">
                            Open Calendar Widget
                        </Button>
                        <p className="text-xs text-zinc-600">Powered by Calendly</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
