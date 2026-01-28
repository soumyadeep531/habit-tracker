const HabitItem = ({ habit, isCompleted, onToggle, isLocked }) => {
    // Handle both MongoDB _id and string id
    const habitId = habit._id || habit.id;

    return (
        <label
            className={`flex items-center gap-3 py-3 border-b border-gray-800 
                ${isLocked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-gray-900/30'} 
                transition-all`}
        >
            <input
                type="checkbox"
                checked={isCompleted}
                onChange={() => !isLocked && onToggle(habitId)}
                disabled={isLocked}
                className="h-5 w-5 accent-white cursor-pointer disabled:cursor-not-allowed"
            />
            <span className="text-base">{habit.name}</span>
        </label>
    );
};

export default HabitItem;
