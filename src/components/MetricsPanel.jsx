import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
} from "recharts";

import {
    Satellite,
    TrendingUp,
    Cloud,
    Zap,
    ChartColumn,
} from "lucide-react";

const data = [
    {
        name: "SSIM",
        value: 91,
    },
    {
        name: "PSNR",
        value: 85,
    },
    {
        name: "Cloud",
        value: 18,
    },
    {
        name: "AI",
        value: 96,
    },
];

export default function MetricsPanel() {

    return (

        <section className="max-w-7xl mx-auto py-16 px-6">

            {/* Heading */}

            <div className="text-center mb-14">

                <span className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-5 py-2 rounded-full text-sm">

                    <ChartColumn className="w-4 h-4"/>

                    Performance Analytics

                </span>

                <h2 className="text-5xl font-bold mt-6">

                    Image Quality Dashboard

                </h2>

                <p className="text-gray-400 mt-4 text-lg">

                    Performance analysis of the AI-generated cloud-free satellite image.

                </p>

            </div>

            {/* Metric Cards */}

            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

                <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 p-6 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300">

                    <Satellite className="w-10 h-10 text-cyan-400"/>

                    <p className="text-gray-400 mt-6">

                        SSIM

                    </p>

                    <h2 className="text-4xl font-bold mt-2 text-cyan-400">

                        0.91

                    </h2>

                </div>

                <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 p-6 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300">

                    <TrendingUp className="w-10 h-10 text-cyan-400"/>

                    <p className="text-gray-400 mt-6">

                        PSNR

                    </p>

                    <h2 className="text-4xl font-bold mt-2 text-cyan-400">

                        34.8 dB

                    </h2>

                </div>

                <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 p-6 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300">

                    <Cloud className="w-10 h-10 text-cyan-400"/>

                    <p className="text-gray-400 mt-6">

                        Cloud Cover

                    </p>

                    <h2 className="text-4xl font-bold mt-2 text-cyan-400">

                        18%

                    </h2>

                </div>

                <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 p-6 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300">

                    <Zap className="w-10 h-10 text-cyan-400"/>

                    <p className="text-gray-400 mt-6">

                        Processing

                    </p>

                    <h2 className="text-4xl font-bold mt-2 text-cyan-400">

                        4.2 s

                    </h2>

                </div>

            </div>

            {/* Chart */}

            <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 p-8 hover:border-cyan-400 transition-all duration-300">

                <h3 className="text-2xl font-semibold mb-8">

                    Performance Comparison

                </h3>

                <div className="h-[420px]">

                    <ResponsiveContainer width="100%" height="100%">

                        <BarChart data={data}>

                            <XAxis
                                dataKey="name"
                                stroke="#94A3B8"
                            />

                            <YAxis
                                stroke="#94A3B8"
                            />

                            <Tooltip
                                cursor={{
                                    fill: "rgba(34,211,238,0.1)",
                                }}
                            />

                            <Bar
                                dataKey="value"
                                fill="#22D3EE"
                                radius={[10,10,0,0]}
                            />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

            </div>

        </section>

    );

}