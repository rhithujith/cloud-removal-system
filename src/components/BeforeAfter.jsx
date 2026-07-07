import ReactCompareImage from "react-compare-image";

import cloudy from "../assets/cloudy.png";
import output from "../assets/output.png";

export default function BeforeAfter() {
    return (
        <div className="mt-20">

            <h2 className="text-3xl font-bold text-center mb-8">
                Before / After Comparison
            </h2>

            <div className="max-w-5xl mx-auto">

                <ReactCompareImage
                    leftImage={cloudy}
                    rightImage={output}
                />

            </div>

        </div>
    );
}