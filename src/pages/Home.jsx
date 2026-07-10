import {
    Sparkles,
    Rocket,
    ShieldCheck,
    Satellite,
} from "lucide-react";

import Navbar from "../components/Navbar";
import UploadBox from "../components/UploadBox";
import ResultViewer from "../components/ResultViewer";
import BeforeAfter from "../components/BeforeAfter";
import MetricsPanel from "../components/MetricsPanel";
import DemoButton from "../components/DemoButton";
import Footer from "../components/footer";
import BackgroundEffects from "../components/BackgroundEffects";
import AnimatedSection from "../components/AnimatedSection";
import ProcessingStatus from "../components/ProcessingStatus";

export default function Home() {

    const loadDemo = () => {
        console.log("Demo Loaded");
    };

    return (

        <div className="min-h-screen">

            <BackgroundEffects />

            <Navbar />

            {/* ================= HERO ================= */}

            <section className="relative overflow-hidden py-28">

                <div className="max-w-7xl mx-auto px-8">

                    <div className="grid lg:grid-cols-2 gap-20 items-center">

                        {/* LEFT */}

                        <div>

                            <div className="inline-flex items-center gap-3 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-5 py-2">

                                <Satellite className="w-5 h-5 text-cyan-400"/>

                                <span className="text-cyan-300">

                                    AI Powered Satellite Processing

                                </span>

                            </div>

                            <h1 className="text-6xl lg:text-7xl font-black mt-8 leading-tight">

                                Cloud Removal

                                <br/>

                                <span className="text-cyan-400">

                                    Using Optical

                                </span>

                                <br/>

                                + SAR Imagery

                            </h1>

                            <p className="mt-8 text-xl text-gray-300 leading-9">

                                Generate cloud-free satellite imagery using
                                Optical imagery, SAR fusion and AI-powered
                                image restoration for Earth Observation.

                            </p>

                            <div className="flex flex-wrap gap-5 mt-12">

                                <button
                                    className="flex items-center gap-3 bg-cyan-500 hover:bg-cyan-600 transition px-8 py-4 rounded-2xl font-semibold shadow-lg shadow-cyan-500/30">

                                    <Rocket className="w-5 h-5"/>

                                    Upload Images

                                </button>

                                <button

                                    onClick={loadDemo}

                                    className="flex items-center gap-3 border border-cyan-500 text-cyan-300 hover:bg-cyan-500/10 transition px-8 py-4 rounded-2xl">

                                    <Sparkles className="w-5 h-5"/>

                                    Load Demo

                                </button>

                            </div>

                        </div>

                        {/* RIGHT */}

                        <div className="relative">

                            <div className="absolute w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[140px]"></div>

                            <img

                                src="/satellite.png"

                                alt="Satellite"

                                className="relative z-10 w-full animate-pulse"

                            />

                        </div>

                    </div>

                </div>

            </section>

            {/* ================= FEATURES ================= */}

            <section className="max-w-7xl mx-auto px-8 mb-24">

                <div className="grid md:grid-cols-3 gap-8">

                    <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 p-8">

                        <Satellite className="w-10 h-10 text-cyan-400"/>

                        <h2 className="text-2xl font-bold mt-5">

                            Satellite Imaging

                        </h2>

                        <p className="text-gray-400 mt-4">

                            Supports Optical and SAR satellite imagery.

                        </p>

                    </div>

                    <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 p-8">

                        <Sparkles className="w-10 h-10 text-cyan-400"/>

                        <h2 className="text-2xl font-bold mt-5">

                            AI Processing

                        </h2>

                        <p className="text-gray-400 mt-4">

                            Deep learning based cloud removal model.

                        </p>

                    </div>

                    <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 p-8">

                        <ShieldCheck className="w-10 h-10 text-cyan-400"/>

                        <h2 className="text-2xl font-bold mt-5">

                            High Accuracy

                        </h2>

                        <p className="text-gray-400 mt-4">

                            Preserves terrain and image quality.

                        </p>

                    </div>

                </div>

            </section>

            {/* ================= MAIN CONTENT ================= */}

            <AnimatedSection>

                <UploadBox />

            </AnimatedSection>

            <AnimatedSection>

                <ProcessingStatus />

            </AnimatedSection>

            <AnimatedSection>

                <DemoButton onDemo={loadDemo} />

            </AnimatedSection>

            <AnimatedSection>

                <ResultViewer />

            </AnimatedSection>

            <AnimatedSection>

                <BeforeAfter />

            </AnimatedSection>

            <AnimatedSection>

                <MetricsPanel />

            </AnimatedSection>

            <Footer />

        </div>

    );

}