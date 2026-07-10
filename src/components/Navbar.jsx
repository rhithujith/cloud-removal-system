import {
    Satellite,
    Home,
    ImagePlus,
    Info,
    CheckCircle2,
} from "lucide-react";

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-cyan-500/20">

            <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

                {/* Logo */}

                <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">

                        <Satellite className="w-7 h-7 text-cyan-400" />

                    </div>

                    <div>

                        <h1 className="text-2xl font-bold tracking-wide">

                            Cloud Removal AI

                        </h1>

                        <p className="text-xs uppercase tracking-[0.35em] text-cyan-400">

                            ISRO Hackathon 2026

                        </p>

                    </div>

                </div>

                {/* Navigation */}

                <div className="hidden lg:flex items-center gap-10">

                    <a
                        href="#"
                        className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition duration-300"
                    >

                        <Home className="w-4 h-4" />

                        Home

                    </a>

                    <a
                        href="#"
                        className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition duration-300"
                    >

                        <ImagePlus className="w-4 h-4" />

                        Upload

                    </a>

                    <a
                        href="#"
                        className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition duration-300"
                    >

                        <Info className="w-4 h-4" />

                        About

                    </a>

                </div>

                {/* Status */}

                <div className="hidden md:flex">

                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20">

                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />

                        <span className="text-sm text-emerald-400 font-medium">

                            System Ready

                        </span>

                    </div>

                </div>

            </div>

        </nav>
    );
}