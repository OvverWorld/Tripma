    import "../../../styles/FlightCard.scss"
    function FlightCard(props){
    const numberFormat = Intl.NumberFormat("en-US", {
        style: "currency",
        currency: props.totalCurrency,
    })
        const formatPrice  = numberFormat.format(props.price)
        return (
            <article onClick={() => props.onSelect()} className={props.isSelected ? "flight-card flight-card--selected" : "flight-card"}  >
                <img className={"flight-card__logo"} src={props.airlineLogo} alt={props.airline}/>
                <div className={"flight-card__info"}>
                    <h2>{props.flightDuration}</h2>
                    <p>{props.airline}</p>
                </div>
                <div className={"flight-card__time"}>
                    <p>{props.departureTime} – {props.arrivalTime}</p>

                </div>
                <div className={"flight-card__stops"}>
                    <p>{props.stops === 0 ? "Nonstop" : props.stops  === 1 ?  `${props.stops} stop` : `${props.stops} stops`}</p>
                 <span>   {props.transferAirports &&  <p>{props.transferAirports}</p>}</span>
                </div>
                <div className={"flight-card__price"}>
                <p>{formatPrice}</p>
                    <span><p>{props.tripType.replace( "-", "   " )}</p></span>
                </div>




            </article>
        )
    }
    export default FlightCard;