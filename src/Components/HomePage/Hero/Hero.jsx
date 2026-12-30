import Worldmap from "../../../assets/World Map.svg";
import "../../../styles/Hero.scss";
function Hero() {
    return (
        <section className="hero">

            <div className={"hero__image"}>
                <img src={Worldmap} alt="World Map" />
            </div>
            <h1 className={"hero__title"}>It’s more than <br/> just a trip</h1>

        </section>
    )
}
export default Hero;