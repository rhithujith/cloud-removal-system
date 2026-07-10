import {
    Cloud,
    Radar,
    Globe,
    Download,
    CheckCircle2,
} from "lucide-react";

import cloudy from "../assets/cloudy.png";
import sar from "../assets/sar.png";
import output from "../assets/output.png";

export default function ResultViewer() {
    return (
        <section className="max-w-7xl mx-auto py-16 px-6">

            {/* Heading */}

            <div className="text-center mb-14">

                <span className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-5 py-2 rounded-full text-sm">

                    <Globe className="w-4 h-4" />

                    AI Generated Results

                </span>

                <h2 className="text-5xl font-bold mt-6">

                    Cloud Removal Results

                </h2>

                <p className="text-gray-400 mt-4 text-lg">

                    Compare Optical, SAR and AI-generated cloud-free imagery.

                </p>

            </div>

            {/* Cards */}

            <div className="grid lg:grid-cols-3 gap-8">

                {/* Cloudy */}

                <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 overflow-hidden hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20">

                    <div className="flex justify-between items-center px-6 py-5 border-b border-slate-700">

                        <div className="flex items-center gap-3">

                            <Cloud className="w-6 h-6 text-cyan-400"/>

                            <h3 className="text-xl font-semibold">

                                Cloudy Image

                            </h3>

                        </div>

                        <span className="bg-yellow-500/20 text-yellow-300 text-xs px-3 py-1 rounded-full">

                            INPUT

                        </span>

                    </div>

                    <img
                        src={cloudy}
                        alt="Cloudy"
                        className="w-full h-72 object-cover transition duration-500 hover:scale-105"
                    />

                    <div className="p-5">

                        <div className="flex items-center gap-2 text-emerald-400">

                            <CheckCircle2 className="w-4 h-4"/>

                            Ready

                        </div>

                        <p className="text-gray-400 mt-3">

                            Original optical satellite image containing cloud cover.

                        </p>

                    </div>

                </div>

                {/* SAR */}

                <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 overflow-hidden hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20">

                    <div className="flex justify-between items-center px-6 py-5 border-b border-slate-700">

                        <div className="flex items-center gap-3">

                            <Radar className="w-6 h-6 text-cyan-400"/>

                            <h3 className="text-xl font-semibold">

                                SAR Image

                            </h3>

                        </div>

                        <span className="bg-blue-500/20 text-blue-300 text-xs px-3 py-1 rounded-full">

                            INPUT

                        </span>

                    </div>

                    <img
                        src={sar}
                        alt="SAR"
                        className="w-full h-72 object-cover transition duration-500 hover:scale-105"
                    />

                    <div className="p-5">

                        <div className="flex items-center gap-2 text-emerald-400">

                            <CheckCircle2 className="w-4 h-4"/>

                            Ready

                        </div>

                        <p className="text-gray-400 mt-3">

                            Synthetic Aperture Radar image used for cloud removal.

                        </p>

                    </div>

                </div>

                {/* Output */}

                <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-emerald-500/20 overflow-hidden hover:border-emerald-400 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/20">

                    <div className="flex justify-between items-center px-6 py-5 border-b border-slate-700">

                        <div className="flex items-center gap-3">

                            <Globe className="w-6 h-6 text-emerald-400"/>

                            <h3 className="text-xl font-semibold">

                                Cloud-Free Output

                            </h3>

                        </div>

                        <span className="bg-emerald-500/20 text-emerald-300 text-xs px-3 py-1 rounded-full">

                            OUTPUT

                        </span>

                    </div>

                    <img
                        src={output}
                        alt="Output"
                        className="w-full h-72 object-cover transition duration-500 hover:scale-105"
                    />

                    <div className="p-5">

                        <div className="flex justify-between items-center">

                            <div>

                                <div className="flex items-center gap-2 text-emerald-400">

                                    <CheckCircle2 className="w-4 h-4"/>

                                    Generated Successfully

                                </div>

                                <p className="text-gray-400 mt-3">

                                    AI-generated cloud-free satellite image.

                                </p>

                            </div>

                            <button
                                disabled
                                className="flex items-center gap-2 bg-cyan-500/10 text-cyan-300 px-4 py-2 rounded-xl cursor-not-allowed"
                            >

                                <Download className="w-4 h-4"/>

                                Download

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}