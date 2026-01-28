import HabitItem from './HabitItem';

const HabitGroup = ({ category, habits, completedHabits, onToggle, isLocked }) => {
    const categoryHabits = habits.filter(h => h.category === category && h.active);

    if (categoryHabits.length === 0) return null;

    return (
        <div className="bg-[#161616] rounded-xl p-5 border border-gray-800">
            <h3 className="text-xs text-gray-400 tracking-widest mb-3 font-semibold">
                {category.toUpperCase()}
            </h3>
            <div>
                {categoryHabits.map(habit => (
                    <HabitItem
                        key={habit.id}
                        habit={habit}
                        isCompleted={completedHabits.includes(habit.id)}
                        onToggle={onToggle}
                        isLocked={isLocked}
                    />
                ))}
            </div>
        </div>
    );
};

export default HabitGroup;
