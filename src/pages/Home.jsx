import Navbar from "../components/Navbar";
import UploadBox from "../components/UploadBox";
import ResultViewer from "../components/ResultViewer";
import BeforeAfter from "../components/BeforeAfter";

export default function Home() {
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
            <ResultViewer />
            <BeforeAfter />
        </div>
    );
}