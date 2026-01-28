import { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './ProgressCalendar.css';

/**
 * ProgressCalendar Component
 * Displays a calendar with habit completion tracking
 * Shows checkmarks for days with 100% completion
 */
const ProgressCalendar = ({ historicalData = {} }) => {
    const [selectedDate, setSelectedDate] = useState(new Date());

    // Get completion data for a specific date
    const getDateData = (date) => {
        const dateKey = date.toISOString().split('T')[0];
        return historicalData[dateKey] || null;
    };

    // Check if a date has 100% completion
    const isDateComplete = (date) => {
        const data = getDateData(date);
        return data && data.completionPercent === 100;
    };

    // Get completion percentage for a date
    const getCompletionPercent = (date) => {
        const data = getDateData(date);
        return data ? data.completionPercent : 0;
    };

    // Custom tile content - shows checkmark for completed days
    const tileContent = ({ date, view }) => {
        if (view === 'month') {
            const percent = getCompletionPercent(date);
            const isComplete = isDateComplete(date);
            const today = new Date();
            const isToday = date.toDateString() === today.toDateString();
            const isFuture = date > today;

            if (isFuture) return null;

            return (
                <div className="tile-content">
                    {isComplete && (
                        <div className="checkmark">✓</div>
                    )}
                    {!isComplete && percent > 0 && (
                        <div className="partial-indicator" style={{ width: `${percent}%` }} />
                    )}
                </div>
            );
        }
    };

    // Custom tile class names for styling
    const tileClassName = ({ date, view }) => {
        if (view === 'month') {
            const isComplete = isDateComplete(date);
            const percent = getCompletionPercent(date);
            const today = new Date();
            const isToday = date.toDateString() === today.toDateString();
            const isFuture = date > today;

            const classes = [];

            if (isToday) classes.push('today-tile');
            if (isComplete) classes.push('complete-tile');
            else if (percent > 0 && percent < 100) classes.push('partial-tile');
            else if (!isFuture && percent === 0) classes.push('missed-tile');
            if (isFuture) classes.push('future-tile');

            return classes.join(' ');
        }
    };

    // Get selected date details
    const selectedData = getDateData(selectedDate);

    return (
        <div className="progress-calendar-container">
            <div className="calendar-header">
                <h2 className="calendar-title">📅 Progress Calendar</h2>
                <p className="calendar-subtitle">Track your habit completion history</p>
            </div>

            <div className="calendar-wrapper">
                <Calendar
                    onChange={setSelectedDate}
                    value={selectedDate}
                    tileContent={tileContent}
                    tileClassName={tileClassName}
                    maxDate={new Date()}
                    className="custom-calendar"
                />
            </div>

            {/* Legend */}
            <div className="calendar-legend">
                <div className="legend-item">
                    <div className="legend-box complete"></div>
                    <span>100% Complete</span>
                </div>
                <div className="legend-item">
                    <div className="legend-box partial"></div>
                    <span>Partial</span>
                </div>
                <div className="legend-item">
                    <div className="legend-box missed"></div>
                    <span>Missed</span>
                </div>
                <div className="legend-item">
                    <div className="legend-box today"></div>
                    <span>Today</span>
                </div>
            </div>

            {/* Selected Date Info */}
            {selectedData && (
                <div className="selected-date-info">
                    <h3 className="info-title">
                        {selectedDate.toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}
                    </h3>
                    <div className="info-stats">
                        <div className="stat-item">
                            <span className="stat-label">Completion</span>
                            <span className="stat-value">{selectedData.completionPercent}%</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-label">Habits Completed</span>
                            <span className="stat-value">
                                {selectedData.completedCount} / {selectedData.totalCount}
                            </span>
                        </div>
                    </div>
                    {selectedData.completionPercent === 100 && (
                        <div className="perfect-day-badge">
                            ✓ Perfect Day
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ProgressCalendar;
