import Navbar from "../components/Navbar";
import UploadBox from "../components/UploadBox";
import ResultViewer from "../components/ResultViewer";
import BeforeAfter from "../components/BeforeAfter";
import MetricsPanel from "../components/MetricsPanel";
import DemoButton from "../components/DemoButton";

export default function Home() {
    const loadDemo = () => {
        console.log("Demo Loaded");
    };

    return (
        <div>
            <Navbar />

            <div className="text-center mt-20">
                <h1 className="text-5xl font-bold">
                    Cloud Removal from Satellite Images
                </h1>

                <p className="mt-6 text-gray-300 text-xl">
                    Upload Optical & SAR Images to Generate Cloud-Free Satellite Images
                </p>
            </div>
            <UploadBox />
            <DemoButton onDemo={loadDemo} />
            <ResultViewer />
            <BeforeAfter />
            <MetricsPanel />
        </div>
    );
}