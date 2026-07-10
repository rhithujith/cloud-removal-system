export default function Footer() {
    return (
        <footer className="border-t border-cyan-500/20 bg-slate-950/60 backdrop-blur-xl mt-24">

            <div className="max-w-7xl mx-auto px-8 py-16">

                <div className="grid md:grid-cols-3 gap-12">

                    {/* Project */}

                    <div>

                        <h2 className="text-3xl font-bold text-cyan-400">

                            🛰 Cloud Removal AI

                        </h2>

                        <p className="text-gray-400 mt-5 leading-8">

                            AI-powered cloud removal from satellite imagery
                            using Optical and SAR image fusion for
                            Earth Observation applications.

                        </p>

                    </div>

                    {/* Technologies */}

                    <div>

                        <h3 className="text-xl font-semibold mb-5">

                            Technologies

                        </h3>

                        <ul className="space-y-3 text-gray-400">

                            <li>⚛ React + Vite</li>

                            <li>🎨 Tailwind CSS</li>

                            <li>🐍 FastAPI</li>

                            <li>🛰 DiffCR AI Model</li>

                            <li>📊 Recharts</li>

                        </ul>

                    </div>

                    {/* Team */}

                    <div>

                        <h3 className="text-xl font-semibold mb-5">

                            Project

                        </h3>

                        <ul className="space-y-3 text-gray-400">

                            <li>ISRO Hackathon 2026</li>

                            <li>Cloud Removal System</li>

                            <li>AI Powered Image Fusion</li>

                            <li>Frontend + Backend</li>

                        </ul>

                    </div>

                </div>

                <div className="border-t border-slate-700 mt-12 pt-8 text-center text-gray-500">

                    © 2026 Cloud Removal AI • Built for ISRO Hackathon

                </div>

            </div>

        </footer>
    );
}