import Worldmap from "../../../assets/World Map.svg";
import "../../../styles/Hero.scss";
import FlightSearch from "./FlightSearch/FlightSearch.jsx";
function Hero() {
    return (
        <section className="hero">

            <div className={"hero__image"}>
                <img src={Worldmap} alt="World Map" />
            </div>
            <div className={"hero__content"}>
                <h1 className={"hero__title"}>It’s more than <br/> just a trip</h1>
                <FlightSearch/>
            </div>
        </section>

    )
}
export default Hero;