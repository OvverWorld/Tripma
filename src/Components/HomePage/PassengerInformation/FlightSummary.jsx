import "../../../styles/SelectedFlightCard.scss"
import formatDuration from "../../../utils/formatDuration.js"
function FlightSummary (props) {

    const transferSegments = props.selectedFlight.slices[0].segments.slice(0,-1);
    const layovers = transferSegments.map((segment,index)=> {
        const nextSegment = props.selectedFlight.slices[0].segments[index + 1]
        const arrivingAt = new Date(segment.arriving_at)
        const arrivingAtTime = arrivingAt.getTime()
        const departingAt = new Date(nextSegment.departing_at)
        const departingAtTime = departingAt.getTime();
        const layoverDuration = departingAtTime - arrivingAtTime;
        const layoverMinutes = Math.floor(layoverDuration / 60000 );
        const  layoverHours = Math.floor((layoverMinutes) / 60);
        const layoverRemainingMinutes = Math.floor((layoverMinutes) % 60);
        const layoverText = `${layoverHours}h ${layoverRemainingMinutes}m in ${segment.destination.iata_code}`;
        return layoverText;
    })
    const numberFormat = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: props.totalCurrency,

    })
    const  subFormat = numberFormat.format(props.subTotal)
    const  taxFormat = numberFormat.format(props.taxTotal)
    const  priceFormat = numberFormat.format(props.price)
    const returnFlight = props.selectedFlight?.slices[1]
    const returnTransferSegments = returnFlight?.segments?.slice(0,-1) ?? [];
    const returnLayovers = returnTransferSegments.map((segment,index)=> {
        const nextReturnSegment = returnFlight?.segments[index + 1]
        const returnArrivingAt = new Date (segment.arriving_at)
        const returnArrivingAtTime = returnArrivingAt.getTime()
        const returnDepartingAt = new Date(nextReturnSegment.departing_at)
        const returnDepartingAtTime = returnDepartingAt.getTime()
        const returnLayoverDuration = returnDepartingAtTime - returnArrivingAtTime;
        const returnLayoverMinutes = Math.floor(returnLayoverDuration / 60000 )
        const returnLayoverHours = Math.floor(returnLayoverMinutes / 60 )
        const returnLayoverRemainingMinutes = Math.floor((returnLayoverMinutes) % 60 )
        const returnLayoverText = `${returnLayoverHours}h ${returnLayoverRemainingMinutes}m in ${segment.destination.iata_code}`;
        return returnLayoverText;
    })

    return (
        <article className="selected-flight-card">
            <div className={"selected-flight-card__flights"}>
                <div className={"selected-flight-card__header"}>
                    <div className={"selected-flight-card__airline"}>
                        <img src={props.airlineLogo} alt=""/>
                        <div className={"selected-flight-card__info"}>
                            <h2>{props.airline}</h2>
                            <p>{props.iataCode}{props.flightNumber}</p>
                        </div>
                    </div>
                    <div className={"selected-flight-card__details"}>
                        <p>{props.flightDuration}</p>
                        <p>{props.departureTime} - {props.arrivalTime}</p>
                        {layovers.map((segment, index) => (
                            <div key={index}>
                                <span>{segment}</span>
                            </div>
                        ))}
                    </div>
                </div>
                {returnFlight && (
                    <div className={"selected-flight-card__header"}>
                        <div className={"selected-flight-card__airline"}>
                            <img src={returnFlight.segments[0].marketing_carrier.logo_symbol_url} alt=""/>
                            <div className={"selected-flight-card__info"}>
                                <h2>{returnFlight.segments[0].marketing_carrier.name}</h2>
                                <p>{returnFlight.segments[0].marketing_carrier.iata_code}{returnFlight.segments[0].marketing_carrier_flight_number}</p>
                            </div>
                        </div>
                        <div className={"selected-flight-card__details"}>
                            <p>{formatDuration(returnFlight.duration)}</p>
                            <p>{returnFlight.segments[0].departing_at.split("T")[1].split(":").slice(0,2).join(":")} - {returnFlight.segments.at(-1).arriving_at.split("T")[1].split(":").slice(0,2).join(":")}</p>
                            {returnLayovers.map((segment, index) => (
                                <div key={index}>
                                    <span>{segment}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                )}
            </div>
            <div className={"selected-flight-card__footer"}>
                <div className={"selected-flight-card__price-row"}>
                    <p>SubTotal</p>
                    <p>{subFormat}</p>

                </div>

                <div className={"selected-flight-card__price-row"}>
                    <p>Taxes and Fees</p>
                    <p> {taxFormat}</p>
                </div>
                <div className={"selected-flight-card__price-row"}>
                    <p> Total</p>
                    <p> {priceFormat}</p>
                </div>
                <div className="selected-flight-card__btn">
                    <button disabled={!props.formAccept}  onClick={()=> props.handleSelectSeats()} type="button">Select seats</button>
                </div>
            </div>

        </article>
    )
}
export default FlightSummary;