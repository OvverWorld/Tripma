    import "../../../../styles/FlightSearch.scss";
    import From from "../../../../assets/From.svg";
    import To from "../../../../assets/To.svg";
    import Calendar from "../../../../assets/calendar with dates.svg";
    import Person from "../../../../assets/passenger.svg";
    import useFlightDates from "../../../../Hooks/useFlightDates.js";
    import useCalendar from "../../../../Hooks/useCalendar.js"
    import {useState} from "react";
    import {useNavigate} from "react-router-dom";
    function FlightSearch() {
        const{ tripType, setTripType, departureDate,returnDate,handleSelectDate,setReturnDate} = useFlightDates()
        const {visibleMonth,handlePreviousMonth,handleNextMonth,nextMonth,weekdays,previousDays,previousDaysNextMonth,nextDays,nextDaysInMonth,nextMonthDays,days} = useCalendar()
        const [isFromOpen, setIsFromOpen] = useState(false);
        const [selectedFrom, setSelectedFrom] = useState("");
        const [isToOpen, setIsToOpen] = useState(false);
        const  [selectedTo, setSelectedTo] = useState("");
            const [isDateOpen, setIsDateOpen] = useState(false);
            const [passenger, setPassenger] = useState(false);
        const [adultCount,setAdultCount] = useState(1);
        const[minorCount,setMinorCount] = useState(0);
        const navigate = useNavigate();
        const handleSelectFrom = (code) => {
            if(code === selectedTo){
                return
            }
            setIsFromOpen(false);
            setSelectedFrom(code);
        }
        const handleSelectTo = (code) => {
            if(code === selectedFrom){
                return
            }
            setSelectedTo(code);
            setIsToOpen(false);
        }

    const handleDone = () => {
            if(tripType === "one-way" && departureDate || tripType === "round-trip" && departureDate && returnDate ) {
                setIsDateOpen(false);
            }
    }

    const handleSearch = (event) => {
            event.preventDefault();
        console.log("Search clicked");
        console.log("Аэропорты:", selectedFrom, selectedTo);
                 if(!selectedFrom || !selectedTo){
                     return
                 }

        console.log("Даты:", departureDate, returnDate);
        console.log("Тип поездки:", tripType);
                 if(tripType === "one-way"){
                  if(!departureDate){
                      return
                  }
                 }
                 if(tripType === "round-trip"){
                     if(!departureDate || !returnDate){
                         return
                     }
                 }
                 console.log({selectedFrom,selectedTo,departureDate, returnDate, tripType});
        navigate("/flights", {
            state: {
                selectedFrom,
                selectedTo,
                departureDate,
                returnDate,
                tripType,
                adultCount,
                minorCount,
            }
        })
    }
    const addAdultPassenger = () => {
            setAdultCount(prev =>{
                if(prev + minorCount >= 9 || prev >= 5) {
                    return prev;
                }else{
                    return prev + 1
                }
            });
    }
    const addMinorPassenger = () => {
            setMinorCount(prev => {
                if(prev + adultCount >= 9 || prev >= 5) {
                    return prev
                }else{
                    return prev + 1
                }
            });
    }
    const deleteAdultPassenger = () =>{
            setAdultCount(prev => {
                if(prev <= 1){
                    return prev;
                } else {
                    return prev - 1;
                }
            });

    }
    const deleteMinorPassenger = () =>{
            setMinorCount(prev =>  {
                if(prev <= 0){
                    return prev;
                }else{
                    return prev - 1;
                }
            });
    }
        return (


            <form onSubmit={handleSearch} className="flight-search">
                <div className={"flight-search__group"}>
                    <button type={"button"} className={"flight-search__field"} onClick={() => setIsFromOpen(!isFromOpen)}>
                        <img src={From} alt="plane"/>
                        <p>{selectedFrom || "From where?"}</p>
                    </button>
                    {isFromOpen && (
                        <div className={"flight-search__dropdown"}>
                            <button type={"button"} onClick={()=> handleSelectFrom("SFO")}>SFO</button>
                            <button type={"button"} onClick={()=> handleSelectFrom("ATL")}>ATL</button>
                            <button type={"button"} onClick={()=> handleSelectFrom("LAX")}>LAX</button>
                            <button type={"button"} onClick={()=> handleSelectFrom("STL")}>STL</button>
                            <button type={"button"} onClick={()=> handleSelectFrom("PVG")}>PVG</button>
                            <button type={"button"} onClick={()=> handleSelectFrom("MSP")}>MSP</button>
                            <button type={"button"} onClick={()=> handleSelectFrom("NRT")}>NRT</button>
                            <button type={"button"} onClick={()=> handleSelectFrom("TLL")}>TLL</button>
                        </div>
                    )}
                </div>
                <div className={"flight-search__group"}>
                    <button type={"button"} className={"flight-search__field"} onClick={() => setIsToOpen(!isToOpen)}>
                        <img src={To} alt="plane"/>
                        <p>{selectedTo || "Where to?"}</p>
                    </button>
                    {isToOpen && (
                        <div className={"flight-search__dropdown"}>
                            <button type={"button"} onClick={()=>  handleSelectTo("SFO")}>SFO</button>
                            <button type={"button"} onClick={()=>  handleSelectTo("ATL")}>ATL</button>
                            <button type={"button"} onClick={()=>  handleSelectTo("LAX")}>LAX</button>
                            <button type={"button"} onClick={()=>  handleSelectTo("STL")}>STL</button>
                            <button type={"button"} onClick={()=>  handleSelectTo("PVG")}>PVG</button>
                            <button type={"button"} onClick={()=>  handleSelectTo("MSP")}>MSP</button>
                            <button type={"button"} onClick={()=>  handleSelectTo("NRT")}>NRT</button>
                            <button type={"button"} onClick={()=>  handleSelectTo("TLL")}>TLL</button>
                        </div>
                    )}
                </div>
                <div className={"flight-search__date-group"}>
                    <button type={"button"} className={"flight-search__field"} onClick={() => setIsDateOpen(!isDateOpen)}>
                        <img src={Calendar} alt="date"/>
                        <p>{departureDate
                        ? returnDate
                        ?`${departureDate.toLocaleString("en-US",{
                            month:"short",
                                    day:"numeric",
                                    year:"numeric",
                                })} - ${returnDate.toLocaleString("en-US",{
                                    month:"short",
                                    day:"numeric",
                                    year:"numeric",
                                })}`
                        : departureDate.toLocaleString("en-US",{
                            month:"short",
                                    day:"numeric",
                                    year:"numeric",
                                })
                        :"Departure - Return"}</p>
                    </button>
                    {isDateOpen && (
                        <div className={"flight-search__calendar-dropdown"}>
                            <div className={"flight-search__calendar-up"}>
                                <label className="flight-search__trip-option">
                                    <input
                                        type="radio"
                                        name="tripType"
                                        value="round-trip"
                                        checked={tripType === "round-trip"}
                                        onChange={() => setTripType("round-trip")}
                                    />
                                    Round trip
                                </label>
                                <label className="flight-search__trip-option">
                                    <input
                                        type="radio"
                                        name="tripType"
                                        value="one-way"
                                        checked={tripType === "one-way"}
                                        onChange={() => {
                                            setTripType("one-way");
                                                setReturnDate("");
                                        }}
                                    />
                                    One way
                                </label>
                                <div className={"flight-search__calendar-up-right"}>
                                    <div className={"flight-search__calendar-departureArrive"}>
                                        <img src={Calendar} alt="date"/>
                                    <p>{departureDate
                                        ? returnDate
                                            ?`${departureDate.toLocaleString("en-US",{
                                                month:"short",
                                                day:"numeric",
                                            })} - ${returnDate.toLocaleString("en-US",{
                                                month:"short",
                                                day:"numeric",
                                            })}`
                                            : departureDate.toLocaleString("en-US",{
                                                month:"short",
                                                day:"numeric",
                                            })
                                        :"Depart - Arrive"}</p>
                                    </div>
                                    <button type={"button"} className={"flight-search__calendar-done"} onClick={()=> handleDone()}>Done</button>
                                </div>
                            </div>


                            <div className={"flight-search__calendar-layout"}>
                                <button type={"button"} className={"flight-search__calendar-month-arrow"} onClick={()=> handlePreviousMonth()}>←</button>
                                <div className={"flight-search__calendar-grids"}>
                                <div className={"flight-search__calendar-column"}>
                                <div className={"flight-search__calendar-month"}>

                                <p>{visibleMonth.toLocaleString("en-US", {
                                    month:"long",
                                    year:"numeric",
                                })}</p>
                                </div>
                                    <div className={"flight-search__days"}>
                                        {weekdays.map((day,index) => (
                                            <div key={index}>
                                                <p >{day}</p>
                                            </div>
                                        ))}
                                        {previousDays.map((cell,index) => (
                                            <div key={index}>
                                              <span className={"flight-search__previous-days"}>  {cell}</span>
                                            </div>
                                        ))}
                                        {days.map((day,index)=>(
                                            <div key={index}>
                                                <button type={"button"} className={(departureDate && (departureDate.getDate() === day ) && (departureDate.getMonth() === visibleMonth.getMonth())) || (returnDate && (returnDate.getDate() === day ) && (returnDate.getMonth() === visibleMonth.getMonth())? "flight-search__day--selected" : "")} onClick={() => handleSelectDate(day, visibleMonth)}>{day}</button>
                                            </div>
                                        ))}
                                        {nextMonthDays.map((day,index)=>(
                                            <div key={index}>
                                                <span className={"flight-search__previous-days"}>{day}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className={"flight-search__calendar-column"}>
                                <div  className={"flight-search__calendar-month flight-search__calendar-month--right"}>
                                    <p>{new Date(visibleMonth.getFullYear(),visibleMonth.getMonth() + 1, 1).toLocaleString("en-US", {
                                        month:"long",
                                        year:"numeric",
                                    })}</p>
                                </div>
                                    <div className={"flight-search__days"}>
                                        {weekdays.map((day,index) => (
                                            <div key={index}>
                                                <p>{day}</p>
                                            </div>
                                        ))}
                                        {previousDaysNextMonth.map((cell,index) => (
                                            <div key={index}>
                                                <span className={"flight-search__previous-days"}>  {cell}</span>
                                            </div>
                                        ))}
                                        {nextDays.map((day)=>(
                                            <div key={day}>
                                                <button type={"button"} className={(departureDate && (departureDate.getDate() === day ) && (departureDate.getMonth() === nextMonth.getMonth())) || (returnDate && (returnDate.getDate() === day ) && (returnDate.getMonth() === nextMonth.getMonth())? "flight-search__day--selected" : "")} onClick={() =>handleSelectDate(day, nextMonth)}>{day}</button>
                                            </div>
                                        ))}
                                        {nextDaysInMonth.map((day,index)=>(
                                            <div key={index}>
                                                <span className={"flight-search__previous-days"}>{day}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                </div>
                                <button type={"button"} className={"flight-search__calendar-month-arrow"} onClick={()=> handleNextMonth()}>→</button>
                            </div>
                            </div>


                    )}
                </div>


                <button type={"button"} className={" flight-search__field flight-search__field--passengers"} onClick={()=> setPassenger(!passenger)}>
                    <img src={Person} alt="passenger    "/>
                    <p> {adultCount} Adult {minorCount > 0 && <span>,{minorCount} Minor</span> } </p>

                </button>
                {passenger && (
                    <div className={"flight-search__passenger-modal-content"}>
                        <div className={"flight-search__passenger-modal-dropdown"}>
                            <div className={"flight-search__passenger-modal-row"}>
                     <p>Adults :</p>
                            <div className={"flight-search__passenger-modal-control"}>
                                <button type={"button"} onClick={()=> deleteAdultPassenger()}>-</button>
                                <span>{adultCount}</span>
                                <button type={"button"} disabled={ adultCount + minorCount >=9 ||adultCount >= 5} onClick={()=>addAdultPassenger()}>+</button>
                            </div>
                            </div>
                            <div className={"flight-search__passenger-modal-row"}>
                            <p>Minors :</p>
                            <div className={"flight-search__passenger-modal-control"}>
                                <button type={"button"} onClick={()=> deleteMinorPassenger()}>-</button>
                                <span>{minorCount}</span>
                                <button type={"button"}  disabled={  minorCount + adultCount >=9 ||minorCount >= 5} onClick={()=> addMinorPassenger()}>+</button>
                            </div>
                            </div>

                        </div>
                    </div>
                )}

                <button type={"submit"}  className={ " flight-search__Search"} >
                    <span>Search</span>
                </button>
            </form>
        )
    }
    export default FlightSearch;