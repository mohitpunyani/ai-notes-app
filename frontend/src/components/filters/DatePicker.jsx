import { useState } from "react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday, addMonths, subMonths } from "date-fns";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedDate } from "../../features/search/searchSlice";

const DatePicker = () => {
    const dispatch = useDispatch();
    const selectedDateStr = useSelector((state) => state.search.selectedDate);
    const selectedDate = selectedDateStr ? new Date(selectedDateStr) : null;

    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [isOpen, setIsOpen] = useState(false);

    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

    // Get days to show (including padding for calendar grid)
    const startDayOfWeek = monthStart.getDay();
    const paddingDays = Array(startDayOfWeek).fill(null);
    const allDays = [...paddingDays, ...daysInMonth];

    const handleDateSelect = (day) => {
        if (day) {
            const dateStr = format(day, "yyyy-MM-dd");
            // Toggle: if clicking same date, clear filter
            if (selectedDateStr === dateStr) {
                dispatch(setSelectedDate(null));
            } else {
                dispatch(setSelectedDate(dateStr));
            }
            setIsOpen(false);
        }
    };

    const handleClearDate = (e) => {
        e.stopPropagation();
        dispatch(setSelectedDate(null));
    };

    return (
        <div className="relative">
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-indigo-300 transition-all"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>{selectedDate ? format(selectedDate, "MMM dd, yyyy") : "Filter by Date"}</span>
                {selectedDate && (
                    <button
                        onClick={handleClearDate}
                        className="ml-1 p-0.5 rounded-full hover:bg-gray-200 transition-colors"
                    >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                )}
            </button>

            {/* Calendar Dropdown */}
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 z-30"
                        onClick={() => setIsOpen(false)}
                    />

                    {/* Calendar */}
                    <div className="absolute right-0 mt-2 z-40 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 w-80">
                        {/* Month Navigation */}
                        <div className="flex items-center justify-between mb-4">
                            <button
                                onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                                className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>

                            <h3 className="text-sm font-bold text-gray-900">
                                {format(currentMonth, "MMMM yyyy")}
                            </h3>

                            <button
                                onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                                className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>

                        {/* Weekday Headers */}
                        <div className="grid grid-cols-7 gap-1 mb-2">
                            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                                <div key={day} className="text-center text-xs font-semibold text-gray-500 py-1">
                                    {day}
                                </div>
                            ))}
                        </div>

                        {/* Calendar Grid */}
                        <div className="grid grid-cols-7 gap-1">
                            {allDays.map((day, index) => {
                                if (!day) {
                                    return <div key={`empty-${index}`} className="aspect-square" />;
                                }

                                const isSelected = selectedDate && isSameDay(day, selectedDate);
                                const isCurrentMonth = isSameMonth(day, currentMonth);
                                const isTodayDate = isToday(day);

                                return (
                                    <button
                                        key={day.toISOString()}
                                        onClick={() => handleDateSelect(day)}
                                        disabled={!isCurrentMonth}
                                        className={`aspect-square flex items-center justify-center text-sm rounded-lg transition-all ${isSelected
                                                ? "bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-500/30"
                                                : isTodayDate
                                                    ? "bg-indigo-50 text-indigo-600 font-semibold border border-indigo-200"
                                                    : isCurrentMonth
                                                        ? "text-gray-700 hover:bg-gray-100"
                                                        : "text-gray-300 cursor-not-allowed"
                                            }`}
                                    >
                                        {format(day, "d")}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Quick Actions */}
                        <div className="mt-4 pt-3 border-t border-gray-100 flex gap-2">
                            <button
                                onClick={() => {
                                    const today = new Date();
                                    dispatch(setSelectedDate(format(today, "yyyy-MM-dd")));
                                    setIsOpen(false);
                                }}
                                className="flex-1 px-3 py-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors"
                            >
                                Today
                            </button>
                            <button
                                onClick={() => {
                                    dispatch(setSelectedDate(null));
                                    setIsOpen(false);
                                }}
                                className="flex-1 px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                            >
                                Clear Filter
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default DatePicker;
