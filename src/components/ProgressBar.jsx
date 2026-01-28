const ProgressBar = ({ percent }) => {
    return (
        <div className="mt-6">
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-400">Daily Progress</span>
                <span className="text-lg font-bold">{percent}%</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-3">
                <div
                    className="bg-white h-3 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${percent}%` }}
                />
            </div>
        </div>
    );
};

export default ProgressBar;
