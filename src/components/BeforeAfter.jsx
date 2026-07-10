import ReactCompareImage from "react-compare-image";

import {
    ArrowLeftRight,
    Cloud,
    Globe,
    MoveHorizontal,
} from "lucide-react";

import cloudy from "../assets/cloudy.png";
import output from "../assets/output.png";

export default function BeforeAfter() {
    return (
        <section className="max-w-7xl mx-auto py-16 px-6">

            {/* Heading */}

            <div className="text-center mb-14">

                <span className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-5 py-2 rounded-full text-sm">

                    <ArrowLeftRight className="w-4 h-4" />

                    Interactive Comparison

                </span>

                <h2 className="text-5xl font-bold mt-6">

                    Before vs After

                </h2>

                <p className="text-gray-400 mt-4 text-lg max-w-3xl mx-auto">

                    Compare the original cloudy satellite image with the
                    AI-generated cloud-free output using the interactive slider.

                </p>

            </div>

            {/* Comparison Card */}

            <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 p-8 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20">

                {/* Labels */}

                <div className="flex justify-between items-center flex-wrap gap-4 mb-8">

                    <div className="flex items-center gap-3 bg-yellow-500/20 text-yellow-300 px-5 py-3 rounded-full">

                        <Cloud className="w-5 h-5" />

                        <span className="font-medium">

                            Original Cloudy Image

                        </span>

                    </div>

                    <div className="flex items-center gap-3 bg-emerald-500/20 text-emerald-300 px-5 py-3 rounded-full">

                        <Globe className="w-5 h-5" />

                        <span className="font-medium">

                            AI Cloud-Free Output

                        </span>

                    </div>

                </div>

                {/* Compare Slider */}

                <div className="rounded-2xl overflow-hidden border border-slate-700">

                    <ReactCompareImage
                        leftImage={cloudy}
                        rightImage={output}
                    />

                </div>

                {/* Footer */}

                <div className="flex justify-center mt-8">

                    <div className="flex items-center gap-3 bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-6 py-3 rounded-full">

                        <MoveHorizontal className="w-5 h-5" />

                        Drag the slider to compare both images

                    </div>

                </div>

            </div>

        </section>
    );
}