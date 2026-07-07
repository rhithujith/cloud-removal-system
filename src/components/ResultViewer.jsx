import cloudy from "../assets/cloudy.png";
import sar from "../assets/sar.png";
import output from "../assets/output.png";

export default function ResultViewer() {
    return (
        <div className="mt-20 px-8">

            <h2 className="text-3xl font-bold text-center mb-10">
                Cloud Removal Result
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Cloudy */}
                <div className="bg-slate-900 rounded-xl shadow-lg p-4">

                    <h3 className="text-center text-xl font-semibold mb-4">
                        Cloudy Image
                    </h3>

                    <img
                        src={cloudy}
                        alt="Cloudy"
                        className="rounded-lg w-full h-72 object-cover"
                    />

                </div>

                {/* SAR */}
                <div className="bg-slate-900 rounded-xl shadow-lg p-4">

                    <h3 className="text-center text-xl font-semibold mb-4">
                        SAR Image
                    </h3>

                    <img
                        src={sar}
                        alt="SAR"
                        className="rounded-lg w-full h-72 object-cover"
                    />

                </div>

                {/* Output */}
                <div className="bg-slate-900 rounded-xl shadow-lg p-4">

                    <h3 className="text-center text-xl font-semibold mb-4">
                        Cloud-Free Output
                    </h3>

                    <img
                        src={output}
                        alt="Output"
                        className="rounded-lg w-full h-72 object-cover"
                    />

                </div>

            </div>

        </div>
    );
}