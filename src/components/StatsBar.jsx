const StatsBar = ({ todayPercent, currentStreak, bestStreak }) => {
    return (
        <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-[#161616] p-4 rounded-xl text-center border border-gray-800">
                <p className="text-xs text-gray-400 tracking-wide mb-1">TODAY</p>
                <p className="text-2xl font-bold">{todayPercent}%</p>
            </div>

            <div className="bg-[#161616] p-4 rounded-xl text-center border border-gray-800">
                <p className="text-xs text-gray-400 tracking-wide mb-1">STREAK</p>
                <p className="text-2xl font-bold">{currentStreak}</p>
            </div>

            <div className="bg-[#161616] p-4 rounded-xl text-center border border-gray-800">
                <p className="text-xs text-gray-400 tracking-wide mb-1">BEST</p>
                <p className="text-2xl font-bold">{bestStreak}</p>
            </div>
        </div>
    );
};

export default StatsBar;
