
    import Plane from "../../../assets/Plane (seat selection).svg"
    import Arrow from "../../../assets/Vector 7.svg"
    import  "../../../styles/SelectedSeats.scss"
    import {useLocation} from "react-router-dom";
    function SelectedSeats() {
        const location = useLocation();
        const state =  location.state;
        console.log(state);
        return (
            <div className="container-seats">
            <section className={"selected-seats"}>

                   <div className={"selected-seats__plane"}>
                       <img src={Plane} alt=""/>
                   </div>
                    <div className={"selected-seats__ticketInfo"}>
    <header className={"selected-seats__headerInfo"}>
    <div className={"selected-seats__airportCode"}>
        <h2>{state.selectedFlight.slices[0].origin.iata_code}</h2>
        <span><img src={Arrow} alt=""/></span>
        <h2>{state.selectedFlight.slices[0].destination.iata_code}</h2>


    </div>
    </header>

                    </div>

            </section>
            </div>
        )
    }
    export default SelectedSeats;