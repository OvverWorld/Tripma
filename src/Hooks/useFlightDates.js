import {useState} from 'react'
function useFlightDates() {
    const [tripType, setTripType] = useState("round-trip");
    const [departureDate, setDepartureDate] = useState("");
    const [returnDate, setReturnDate] = useState("");
    const handleSelectDate = (day,month) => {
        const selectedDate =  new Date(
            month.getFullYear(),
            month.getMonth(),
            day

        )
        const year = selectedDate.getFullYear()
        const monthNumber = selectedDate.getMonth()+1;
        const dayNumber = selectedDate.getDate();
        const monthString = monthNumber.toString().padStart(2, "0");
        const dayString = dayNumber.toString().padStart(2, "0");
        const formattedDate = `${year}-${monthString}-${dayString}`;
        if(tripType === "one-way"){
            setDepartureDate(selectedDate)
            setReturnDate("")

        } else if(!departureDate){
            setDepartureDate(selectedDate)
        }else if(selectedDate < departureDate){
            setDepartureDate(selectedDate)
            setReturnDate("")
        }else if( departureDate && returnDate ) {
            setDepartureDate(selectedDate)
            setReturnDate("");
        }else {
            setReturnDate(selectedDate)
        }

    }
    return {
        tripType,
        setTripType,
        departureDate,
        setDepartureDate,
        returnDate,
        setReturnDate,
        handleSelectDate
    }
}
export default useFlightDates;