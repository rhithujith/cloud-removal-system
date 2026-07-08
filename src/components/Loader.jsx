export default function Loader() {
    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

            <div className="bg-slate-900 rounded-2xl p-10 w-[450px] text-center shadow-2xl">

                {/* Spinner */}
                <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
                </div>

                <h2 className="text-2xl font-bold text-white">
                    Processing Images
                </h2>

                <p className="text-gray-400 mt-3">
                    Uploading Optical & SAR Images...
                </p>

                {/* Progress Bar */}
                <div className="w-full bg-slate-700 rounded-full h-3 mt-8">
                    <div className="bg-cyan-400 h-3 rounded-full w-3/4 animate-pulse"></div>
                </div>

                <p className="text-gray-500 mt-5 text-sm">
                    AI Model is generating a cloud-free image...
                </p>

            </div>

        </div>
    );
}
