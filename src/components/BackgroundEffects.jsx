export default function BackgroundEffects() {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden">

            {/* Cyan Glow */}

            <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] animate-pulse"></div>

            {/* Blue Glow */}

            <div className="absolute bottom-10 right-20 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[180px] animate-pulse"></div>

            {/* Purple Glow */}

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-indigo-500/10 rounded-full blur-[170px] animate-pulse"></div>

        </div>
    );
}