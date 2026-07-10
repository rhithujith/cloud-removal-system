import {
    Upload,
    CheckCircle2,
    Cpu,
    Sparkles,
    Image,
} from "lucide-react";

const steps = [
    {
        icon: Upload,
        title: "Images Uploaded",
        status: "Completed",
        color: "text-emerald-400",
    },
    {
        icon: CheckCircle2,
        title: "Validation",
        status: "Completed",
        color: "text-emerald-400",
    },
    {
        icon: Cpu,
        title: "AI Processing",
        status: "Ready",
        color: "text-cyan-400",
    },
    {
        icon: Sparkles,
        title: "Cloud Removal",
        status: "Waiting",
        color: "text-yellow-400",
    },
    {
        icon: Image,
        title: "Output Generated",
        status: "Pending",
        color: "text-gray-400",
    },
];

export default function ProcessingStatus() {

    return (

        <section className="max-w-7xl mx-auto py-16 px-6">

            <div className="text-center mb-12">

                <span className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-5 py-2 rounded-full text-sm">

                    AI Workflow

                </span>

                <h2 className="text-5xl font-bold mt-6">

                    Processing Pipeline

                </h2>

                <p className="text-gray-400 mt-4">

                    Current processing stages of the cloud removal pipeline.

                </p>

            </div>

            <div className="grid md:grid-cols-5 gap-6">

                {steps.map((step, index) => {

                    const Icon = step.icon;

                    return (

                        <div
                            key={index}
                            className="rounded-3xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 p-6 text-center hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300"
                        >

                            <Icon className={`w-10 h-10 mx-auto ${step.color}`} />

                            <h3 className="mt-5 font-semibold">

                                {step.title}

                            </h3>

                            <p className={`mt-3 text-sm ${step.color}`}>

                                {step.status}

                            </p>

                        </div>

                    );

                })}

            </div>

        </section>

    );

}