import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
} from "recharts";

const data = [
    {
        name: "SSIM",
        value: 0.91,
    },
    {
        name: "PSNR",
        value: 34.8,
    },
    {
        name: "Cloud %",
        value: 18,
    },
];

export default function MetricsPanel() {
    return (
        <div className="mt-20">

            <h2 className="text-3xl font-bold text-center mb-8">
                Image Quality Metrics
            </h2>

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

                <div className="bg-slate-900 rounded-xl p-8">

                    <h3 className="text-2xl font-semibold mb-6">
                        Statistics
                    </h3>

                    <div className="space-y-5 text-xl">

                        <p>
                            SSIM :
                            <span className="text-cyan-400">
                                {" "}0.91
                            </span>
                        </p>

                        <p>
                            PSNR :
                            <span className="text-cyan-400">
                                {" "}34.8 dB
                            </span>
                        </p>

                        <p>
                            Cloud Coverage :
                            <span className="text-cyan-400">
                                {" "}18%
                            </span>
                        </p>

                        <p>
                            Processing Time :
                            <span className="text-cyan-400">
                                {" "}4.2 sec
                            </span>
                        </p>

                    </div>

                </div>

                <div className="bg-slate-900 rounded-xl p-5 h-96">

                    <ResponsiveContainer width="100%" height="100%">

                        <BarChart data={data}>

                            <XAxis dataKey="name" />

                            <YAxis />

                            <Tooltip />

                            <Bar
                                dataKey="value"
                            />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

            </div>

        </div>
    );
}