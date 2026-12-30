import "../../../styles/FlightDeals.scss"
import Shanghai from "../../../assets/Shanghai.png"
function FlightDeals() {
    return (
        <section className={"flight-deals"}>
<h2>Find your next adventure with these <span>flight deals</span></h2>
            <div className={"flight-deals__cards"}>
                <article className={"flight-deals__card"}>
                    <img src= {Shanghai} alt="Shangai-png"/>
  <div className={"flight-deals__card--info"}>
<div className={"flight-deals__card-info-left"}>
    <h3>The Bund, <span>Shanghai</span></h3>
    <p>China’s most international city</p>
</div>
      <div className={"flight-deals__card-info-right"}>
          <p>$598</p>
      </div>
  </div>
                </article>
                <article className={"flight-deals__card"}>
                    <img src= {Shanghai} alt="Shangai-png"/>
                    <div className={"flight-deals__card--info"}>
                        <div className={"flight-deals__card-info-left"}>
                            <h3>The Bund, <span>Shanghai</span></h3>
                            <p>China’s most international city</p>
                        </div>
                        <div className={"flight-deals__card-info-right"}>
                            <p>$598</p>
                        </div>
                    </div>
                </article>
                <article className={"flight-deals__card"}>
                    <img src= {Shanghai} alt="Shangai-png"/>
                    <div className={"flight-deals__card--info"}>
                        <div className={"flight-deals__card-info-left"}>
                            <h3>The Bund, <span>Shanghai</span></h3>
                            <p>China’s most international city</p>
                        </div>
                        <div className={"flight-deals__card-info-right"}>
                            <p>$598</p>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    )
}
export default FlightDeals;