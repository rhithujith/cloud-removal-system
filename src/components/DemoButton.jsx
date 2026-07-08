
export default function DemoButton({ onDemo }) {
    return (
        <div className="flex justify-center mt-8">
            <button
                onClick={onDemo}
                className="bg-emerald-600 hover:bg-emerald-700 px-8 py-3 rounded-xl font-semibold transition"
            >
                🎯 Load Demo Images
            </button>
        </div>
    );
}