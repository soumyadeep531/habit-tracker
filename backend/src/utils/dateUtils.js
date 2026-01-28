/**
 * Get today's date in YYYY-MM-DD format
 */
export const getToday = () => {
    return new Date().toISOString().split('T')[0];
};

/**
 * Get yesterday's date in YYYY-MM-DD format
 */
export const getYesterday = () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday.toISOString().split('T')[0];
};

/**
 * Check if a date string is today
 */
export const isToday = (dateString) => {
    return dateString === getToday();
};

/**
 * Check if date is in the past
 */
export const isPastDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date(getToday());
    return date < today;
};

/**
 * Format date for display
 */
export const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};
