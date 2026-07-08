import { useState } from "react";
import { useDropzone } from "react-dropzone";
import Loader from "./Loader";

export default function UploadBox() {
    const [opticalImage, setOpticalImage] = useState(null);
    const [sarImage, setSarImage] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleUpload = async () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            alert("Generate button clicked!");
        }, 2000);
    };

    const opticalDropzone = useDropzone({
        accept: {
            "image/*": [],
        },
        multiple: false,
        onDrop: (acceptedFiles) => {
            if (acceptedFiles.length > 0) {
                setOpticalImage(
                    Object.assign(acceptedFiles[0], {
                        preview: URL.createObjectURL(acceptedFiles[0]),
                    })
                );
            }
        },
    });

    const sarDropzone = useDropzone({
        accept: {
            "image/*": [],
        },
        multiple: false,
        onDrop: (acceptedFiles) => {
            if (acceptedFiles.length > 0) {
                setSarImage(
                    Object.assign(acceptedFiles[0], {
                        preview: URL.createObjectURL(acceptedFiles[0]),
                    })
                );
            }
        },
    });

    return (
        <>
            {loading && <Loader />}

            <div className="mt-16 flex justify-center gap-10 flex-wrap">

                {/* Optical Upload */}
                <div
                    {...opticalDropzone.getRootProps()}
                    className="w-80 min-h-80 border-2 border-dashed border-cyan-400 rounded-xl p-4 cursor-pointer hover:bg-slate-800 transition"
                >
                    <input {...opticalDropzone.getInputProps()} />

                    <h2 className="text-xl font-semibold text-center mb-3">
                        Optical Image
                    </h2>

                    {opticalImage ? (
                        <>
                            <img
                                src={opticalImage.preview}
                                alt="Optical"
                                className="w-full h-44 object-cover rounded-lg"
                            />

                            <p className="mt-3 text-sm text-center break-all">
                                {opticalImage.name}
                            </p>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setOpticalImage(null);
                                }}
                                className="mt-3 w-full bg-red-600 hover:bg-red-700 rounded-lg py-2"
                            >
                                Remove
                            </button>
                        </>
                    ) : (
                        <p className="text-gray-400 text-center mt-20">
                            Drag & Drop or Click
                        </p>
                    )}
                </div>

                {/* SAR Upload */}
                <div
                    {...sarDropzone.getRootProps()}
                    className="w-80 min-h-80 border-2 border-dashed border-cyan-400 rounded-xl p-4 cursor-pointer hover:bg-slate-800 transition"
                >
                    <input {...sarDropzone.getInputProps()} />

                    <h2 className="text-xl font-semibold text-center mb-3">
                        SAR Image
                    </h2>

                    {sarImage ? (
                        <>
                            <img
                                src={sarImage.preview}
                                alt="SAR"
                                className="w-full h-44 object-cover rounded-lg"
                            />

                            <p className="mt-3 text-sm text-center break-all">
                                {sarImage.name}
                            </p>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setSarImage(null);
                                }}
                                className="mt-3 w-full bg-red-600 hover:bg-red-700 rounded-lg py-2"
                            >
                                Remove
                            </button>
                        </>
                    ) : (
                        <p className="text-gray-400 text-center mt-20">
                            Drag & Drop or Click
                        </p>
                    )}
                </div>
                <div className="flex justify-center mt-10">
                    <button
                        className="bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-lg text-lg font-semibold"
                        onClick={handleUpload}>
                        Generate Cloud-Free Image
                    </button>
                </div>

            </div>
        </>
    );
}