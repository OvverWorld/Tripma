
        import {useLocation} from "react-router-dom";
        import FlightCard from "../FlightCard/FlightCard.jsx";
        import "../../../styles/FlightPage.scss"
        import From from "../../../assets/From.svg"
        import To from "../../../assets/To.svg"
        import Date from "../../../assets/calendar with dates.svg"
        import Person from "../../../assets/passenger.svg"
        import {useState} from "react";
        import {useGetFlightsQuery} from "../../../redux/flightApi.js"
        import SelectedFlightCard from  "../FlightCard/SelectedFlightCard.jsx"
        import PriceInsights from "../PriceInsights/PriceInsights.jsx"
        import formatDuration from "../../../utils/formatDuration.js";
        import Map from "../../../assets/Map.png"
        import {useNavigate} from "react-router-dom";
        function FlightPage() {
            const [showAllFlights, setShowAllFlights] = useState(false)
            const[selectedFlightId, setSelectedFlight] = useState(null)
            const location = useLocation();
            const state = location.state;
            const [isModalOpen, setIsModalOpen] = useState(null);
            const departureDateForApi =  state?.departureDate ? `${state.departureDate.getFullYear()}-${(state.departureDate.getMonth() + 1).toString().padStart(2, "0") }-${state.departureDate.getDate().toString().padStart(2, "0")}` : ""
            const returnDateForApi = state?.returnDate ? `${state.returnDate.getFullYear()}-${(state.returnDate.getMonth() + 1).toString().padStart(2, "0") }-${state.returnDate.getDate().toString().padStart(2, "0")}`  : ""
            const flightResult = useGetFlightsQuery(
                {
                    from:state?.selectedFrom,
                    to:state?.selectedTo,
                    departureDate:departureDateForApi,
                    returnDate:returnDateForApi,
                    adultCount:state?.adultCount,
                    minorCount:state?.minorCount,
                },
                {
                    skip: !state?.selectedFrom || !state?.selectedTo || !state?.departureDate || state?.tripType === "round-trip" && !state?.returnDate
                }
            )
            console.log( "FLIGHT RESULT",flightResult)
            console.log("QUERY ERROR:", flightResult.error);
            console.log(state);
            const navigate = useNavigate();
            const handleClickInfo =  () => {
                navigate("/passenger-information",{
                    state:{
                        selectedFlight:selectedFlight,
                        adultCount:state.adultCount,
                        minorCount:state.minorCount,

                    }
                })
                console.log("Navigating with:", selectedFlight)

            }
            if(state === null  || state === undefined || !state.selectedFrom || !state.selectedTo || !state.departureDate || state.tripType === "round-trip" && !state.returnDate || state.tripType !== "round-trip" && state.tripType !== "one-way") {
                return(
                    <div>
                        <h1>Сначала выполните поиск рейсов</h1>
                    </div>
                )
            }
            const selectedFlight  = flightResult.data?.find( flight => flight.id === selectedFlightId)
            if(selectedFlight && selectedFlight?.slices[1]) {
                console.log("Selected flight",selectedFlight.slices[1].duration)
            }
            console.log("Selected flight:", selectedFlight)

            return (
                <main >
        <div className={"flight-page"}>
            <div className={"flight-page__search"}>
            <div className={"flight-page__search-from"}>
                <img src={From} alt=""/>
            <p>{state.selectedFrom}</p>
                </div>
            <div className={"flight-page__search-to"}>
                <img src= {To} alt=""/>
                <p> {state.selectedTo}</p>
            </div>
            <div className={"flight-page__search-date"}>
                <img src={Date} alt=""/>
                <p>
                    {state.departureDate.toLocaleString("en-US", {
                        month: "short",
                        year: "numeric",
                        day: "numeric",
                    })}

                    {state.tripType === "round-trip" && (
                        <>
                            {" - "}
                            {state.returnDate.toLocaleString("en-US", {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                            })}
                        </>
                    )}
                </p>
            </div>
            <div className={"flight-page__search-passengers"}>
                <img src={Person} alt=""/>
                <p>{state.adultCount} Adult  {state.minorCount > 0 && (
                    <>
                        {","}

                        {state.minorCount}
                        { " Minor"}
                    </>
                )} </p>
            </div>
                <button   className={ " flight-page__Search"} >
                    <span>Search</span>
                </button>
        </div>
            <div className={"flight-page__filters"}>
                <div className={"flight-page__filter"}>
                    <button type={"button"} onClick={()=> setIsModalOpen(prev => prev === "maxPrice" ? null :"maxPrice")}>Max price
                        <span>▾</span>
                    </button>
                    {isModalOpen === "maxPrice" && (
                        <div className={"flight-page__modal"}>
                            <button>Max Price</button>
                            <button>Low price</button>
                        </div>
                    )}
                </div>
                <div className={"flight-page__filter"}>
                <button type={"button"} onClick={()=> setIsModalOpen(prev => prev ==="shops" ? null :"shops")}>Shops
                    <span>▾</span> </button>
                    {isModalOpen === "shops" && (
                        <div className={"flight-page__modal"}>
                            <button>Max Price</button>
                            <button>Low price</button>
                        </div>
                    )}
                </div>
                <div className={"flight-page__filter"}>
                <button type={"button"} onClick={()=> setIsModalOpen(prev => prev ==="times" ? null :"times")}>Times
                    <span>▾</span></button>
                    {isModalOpen === "times" && (
                        <div className={"flight-page__modal"}>
                            <button>Max Price</button>
                            <button>Low price</button>
                        </div>
                    )}
                </div>
                <div className={"flight-page__filter"}>
                <button type={"button"} onClick={()=> setIsModalOpen(prev => prev === "airlines" ? null : "airlines")}>Airlines
                    <span>▾</span></button>
                    {isModalOpen === "airlines" && (
                        <div className={"flight-page__modal"}>
                            <button>Max Price</button>
                            <button>Low price</button>
                        </div>
                    )}
                </div>

                <div className={"flight-page__filter"}>
                    <button type={"button"} onClick={()=> setIsModalOpen(prev => prev === "seatClass" ? null : "seatClass")}>Seat class
                        <span>▾</span></button>
                    {isModalOpen === "seatClass" && (
                        <div className={"flight-page__modal"}>
                            <button>Max Price</button>
                            <button>Low price</button>
                        </div>
                    )}
                </div>

                <div className={"flight-page__filter"}>
                    <button type={"button"} onClick={()=> setIsModalOpen(prev => prev === "more" ? null :"more")}>More
                        <span>▾</span></button>
                    {isModalOpen === "more" && (
                        <div className={"flight-page__modal"}>
                            <button>Max Price</button>
                            <button>Low price</button>
                        </div>
                    )}
                </div>
            </div>

            <p className={"flight-page__choose"}>Choose a <span>departing</span> flight</p>
            <div className={"flight-page__content"}>
                <div className={"flight-page__container"}>
            <div className={"flight-page__results"}>
                {flightResult.isLoading ?
                    (<p>Загрузка рейсов...</p>) : flightResult.isError ?(<p>Ошибка :(</p>) : flightResult.data?.length === 0 ?(<p>Актуальных рейсов не <найдено></найдено></p>) : flightResult.data?.slice(0,showAllFlights ? flightResult.data?.length : 6).map((flight)=> {
const transferSegments = flight.slices[0].segments.slice(0,-1)
                        const transferCodes = transferSegments.map((segment)=> {
                            return segment.destination.iata_code;
                        })
                        const transferText = transferCodes.join(", ");
                        console.log(transferCodes)
    if( transferSegments.length > 0 ){
        console.log("FLIGHT-IATA-code", transferSegments);
    }

                        return <FlightCard key={flight.id} airlineLogo={flight.owner.logo_symbol_url} airline={flight.owner.name} price={flight.total_amount}  totalCurrency={flight.total_currency}  departureTime={flight.slices[0].segments[0].departing_at.split("T")[1].split(":").slice([0],[2]).join(":")} arrivalTime={flight.slices[0].segments.at(-1).arriving_at.split("T")[1].split(":").slice(0,2).join(":")} flightDuration={formatDuration(flight.slices[0].duration)} stops={flight.slices[0].segments.length-1} transferAirports={transferText} tripType={state.tripType} flightId={flight.id} onSelect={()=>setSelectedFlight(flight.id)} isSelected={selectedFlightId === flight.id} />
                        })
                }
            </div>
                    {flightResult.data?.length > 6 && (
                        <button className={"flight-page__btn"} onClick={()=> setShowAllFlights(!showAllFlights)}>{showAllFlights ? "Show less flights" : "Show all flights"}</button>

                    )}
                    <div className="flight-page__img">
                    <img src= {Map} alt=""/>
                    </div>
                </div>

                <div className={"flight-page__sidebar"}>
            {selectedFlight ?  (
                <SelectedFlightCard selectedFlight={selectedFlight} airlineLogo={selectedFlight.owner.logo_symbol_url} airline={selectedFlight.owner.name} totalCurrency={selectedFlight.total_currency} price={selectedFlight.total_amount} subTotal={selectedFlight.base_amount} taxTotal={selectedFlight.tax_amount} departureTime={selectedFlight.slices[0].segments[0].departing_at.split("T")[1].split(":").slice([0],[2]).join(":")} arrivalTime={selectedFlight.slices[0].segments.at(-1).arriving_at.split("T")[1].split(":").slice(0,2).join(":")} flightDuration={formatDuration(selectedFlight.slices[0].duration)} stops={selectedFlight.slices[0].segments.length-1}  tripType={state.tripType} flightId={selectedFlight.id} infoCLick ={handleClickInfo}    flightNumber={selectedFlight.slices[0].segments[0].marketing_carrier_flight_number} iataCode={selectedFlight.slices[0].segments[0].marketing_carrier.iata_code} />
            ) :  <PriceInsights departureDate={state.departureDate} from={state.selectedFrom} to={state.selectedTo} adultCount={state.adultCount} minorCount={state.minorCount} offers={flightResult.data}  returnDate={state.returnDate}/>
            }

                </div>

            </div>

        </div>

                </main>
            )
        }
        export default FlightPage;