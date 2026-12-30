import {useLocation} from "react-router-dom";
function PassengerInformation() {
    const location = useLocation();
    const state = location.state.selectedFlight;
    return(
        <div>
            <p>{state.owner.name}</p>
            <p>{state.total_amount}</p>
            <p>{state.total_currency}</p>
        </div>
    )
}
export default PassengerInformation;