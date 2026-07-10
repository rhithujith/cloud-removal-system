import { useState } from "react";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";

import {
    ImagePlus,
    Radar,
    Rocket,
    Trash2,
    CheckCircle2,
    UploadCloud,
} from "lucide-react";

import Loader from "./Loader";

export default function UploadBox() {

    const [opticalImage, setOpticalImage] = useState(null);
    const [sarImage, setSarImage] = useState(null);

    const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!opticalImage || !sarImage) {
        toast.error("Please upload both Optical and SAR images.");
        return;
    }

    const toastId = toast.loading("Generating cloud-free image...");

    setLoading(true);

    setTimeout(() => {
        setLoading(false);

        toast.success(
            "Cloud-free image generated successfully!",
            {
                id: toastId,
            }
        );

    }, 2000);
};;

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

        <section className="max-w-7xl mx-auto py-16 px-6">

            {/* Section Heading */}

            <div className="text-center mb-14">

                <span className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-5 py-2 rounded-full text-sm">

                    <UploadCloud className="w-4 h-4" />

                    Upload Satellite Data

                </span>

                <h2 className="text-5xl font-bold mt-6">

                    Upload Images

                </h2>

                <p className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto">

                    Upload Optical and SAR satellite imagery to generate
                    high-quality cloud-free outputs using AI.

                </p>

            </div>

            {/* Upload Cards */}

            <div className="grid lg:grid-cols-2 gap-8">

                {/* Optical */}

                <div
                    {...opticalDropzone.getRootProps()}
                    className="group cursor-pointer rounded-3xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 p-8 hover:border-cyan-400 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300"
                >

                    <input {...opticalDropzone.getInputProps()} />

                    {!opticalImage ? (

                        <div className="text-center py-10">

                            <div className="w-20 h-20 rounded-full bg-cyan-500/10 mx-auto flex items-center justify-center mb-6">

                                <ImagePlus className="w-10 h-10 text-cyan-400" />

                            </div>

                            <h3 className="text-2xl font-bold">

                                Optical Image

                            </h3>

                            <p className="text-gray-400 mt-4">

                                Drag & Drop or Click to Browse

                            </p>

                            <p className="text-gray-500 text-sm mt-3">

                                PNG • JPG • JPEG • TIFF

                            </p>

                        </div>

                    ) : (

                        <div>

                            <img
                                src={opticalImage.preview}
                                alt="Optical"
                                className="rounded-2xl w-full h-64 object-cover transition duration-500 hover:scale-105"
                            />

                            <div className="flex justify-between items-center mt-5">

                                <div>

                                    <p className="text-cyan-300 font-medium truncate">

                                        {opticalImage.name}

                                    </p>

                                    <div className="flex items-center gap-2 mt-2 text-emerald-400 text-sm">

                                        <CheckCircle2 className="w-4 h-4" />

                                        Ready

                                    </div>

                                </div>

                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setOpticalImage(null);
                                    }}
                                    className="bg-red-500/20 hover:bg-red-500 px-4 py-2 rounded-xl transition"
                                >

                                    <Trash2 className="w-5 h-5" />

                                </button>

                            </div>

                        </div>

                    )}

                </div>

                {/* SAR */}

                <div
                    {...sarDropzone.getRootProps()}
                    className="group cursor-pointer rounded-3xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 p-8 hover:border-cyan-400 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300"
                >

                    <input {...sarDropzone.getInputProps()} />

                    {!sarImage ? (

                        <div className="text-center py-10">

                            <div className="w-20 h-20 rounded-full bg-cyan-500/10 mx-auto flex items-center justify-center mb-6">

                                <Radar className="w-10 h-10 text-cyan-400" />

                            </div>

                            <h3 className="text-2xl font-bold">

                                SAR Image

                            </h3>

                            <p className="text-gray-400 mt-4">

                                Drag & Drop or Click to Browse

                            </p>

                            <p className="text-gray-500 text-sm mt-3">

                                PNG • JPG • JPEG • TIFF

                            </p>

                        </div>

                    ) : (

                        <div>

                            <img
                                src={sarImage.preview}
                                alt="SAR"
                                className="rounded-2xl w-full h-64 object-cover transition duration-500 hover:scale-105"
                            />

                            <div className="flex justify-between items-center mt-5">

                                <div>

                                    <p className="text-cyan-300 font-medium truncate">

                                        {sarImage.name}

                                    </p>

                                    <div className="flex items-center gap-2 mt-2 text-emerald-400 text-sm">

                                        <CheckCircle2 className="w-4 h-4" />

                                        Ready

                                    </div>

                                </div>

                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSarImage(null);
                                    }}
                                    className="bg-red-500/20 hover:bg-red-500 px-4 py-2 rounded-xl transition"
                                >

                                    <Trash2 className="w-5 h-5" />

                                </button>

                            </div>

                        </div>

                    )}

                </div>

            </div>

            {/* Generate Button */}

            <div className="flex justify-center mt-16">

                <button
                    onClick={handleUpload}
                    className="flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 active:scale-95 transition-all duration-300 px-12 py-4 rounded-2xl text-lg font-bold shadow-xl shadow-cyan-500/30"
                >

                    <Rocket className="w-6 h-6" />

                    Generate Cloud-Free Image

                </button>

            </div>

        </section>
    </>
);
}