import {useState} from "react";
function useCalendar(){
    const [visibleMonth,setVisibleMonth] = useState(new Date());
    const handlePreviousMonth = () => {
        setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1));
    }
    const handleNextMonth = () => {
        setVisibleMonth(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1));
    }
    const daysInVisibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate();
    const daysInPreviousMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 0).getDate();
    const nextMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() +1 ,1)
    const daysInNextMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 2,  0).getDate();
    const firstDayOfMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth())
    const startOffset =  firstDayOfMonth.getDay();
    const startOffsetNextMonth = nextMonth.getDay();
    const nextDays = Array.from(
        {length: daysInNextMonth},
        (_,index) => index  +1
    )
    const days = Array.from(
        {length: daysInVisibleMonth},
        (_,index) => index + 1
    )
    const weekdays = ["S","M","T","W","T","F","S"];
    const nextDaysCount = 42 - startOffset - daysInVisibleMonth;
    const nextMonthDaysCount = 42 - startOffsetNextMonth - daysInNextMonth
    const previousDays = Array.from(
        { length: startOffset },
        (_,index) => daysInPreviousMonth - startOffset + index +1
    )
    const  daysInPreviousMonthForNextCalendar = new Date(nextMonth.getFullYear(), nextMonth.getMonth() , 0).getDate();

    const nextMonthDays = Array.from(
        {length: nextDaysCount},
        (_,index) => index + 1
    )
    const nextDaysInMonth = Array.from(
        {length: nextMonthDaysCount},
        (_,index) => index + 1
    )

    const previousDaysNextMonth = Array.from(
        {
            length:startOffsetNextMonth  },
        (_,index) => daysInPreviousMonthForNextCalendar - startOffsetNextMonth + index + 1

    )

    return {
        visibleMonth,
        handlePreviousMonth,
        handleNextMonth,
        setVisibleMonth,
        daysInVisibleMonth,
        daysInPreviousMonth,
        nextMonth,
        daysInNextMonth,
        startOffset,
        startOffsetNextMonth,
        weekdays,
        previousDays,
        previousDaysNextMonth,
        nextDaysInMonth,
        nextMonthDays,
        days,
        nextDays

    }
}
export default useCalendar;