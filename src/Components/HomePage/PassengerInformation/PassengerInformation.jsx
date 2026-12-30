        import {useLocation,useNavigate} from "react-router-dom";
        import "../../../styles/PassengerInformation.scss"
        import FlightSummary   from "./FlightSummary.jsx";
        import "../../../styles/FlightSummary.scss"
        import {useState} from "react";
        import formatDuration from "../../../utils/formatDuration.js";
        import Bags from "../../../assets/bags.png"
        function PassengerInformation() {
            const location = useLocation();
            const state = location.state
            console.log(location.state)
            const [count, setCount] = useState(0);
            const [formAccept,setFormAccept] = useState(false);
            const [passenger, setPassenger] = useState(null);
            const [emergencyPassenger, setEmergencyPassenger] = useState({firstName:"",lastName:"",email:"",phone:""});
            const [sameAsPassenger, setSameAsPassenger] = useState(false);
            const navigate = useNavigate();
          const addCount = () => {
              setCount(prev =>{

                      return prev + 1

              })
          }
          const deleteCount = () => {
              setCount(prev =>{
                  if(prev <= 0){
                      return prev
                  }else{
                      return prev - 1
                  }
              })
          }
          const handleSumbit =  (e) => {
              e.preventDefault()
              const form = e.currentTarget
              if(form.checkValidity()) {
                      const formData = new FormData(e.currentTarget)
                     const passenger = {
                         firstName:formData.get("First-name"),
                         lastName:formData.get("Last-name"),
                         email:formData.get("Email"),
                         phone:formData.get("Phone"),
                     }

                     const emergencyPassenger = {
                         firstName:formData.get("Emergency-First-name"),
                         lastName:formData.get("Emergency-Last-name"),
                         phone:formData.get("Emergency-Phone"),
                         email:formData.get("Emergency-Email"),
                     }

                 setPassenger(passenger)
                 setEmergencyPassenger(emergencyPassenger)
                  setFormAccept(true)

              }else{
                  form.reportValidity()
              }
          }
            const handleFormChange = () => {

               setFormAccept( false);
            }
            const handleSelectSeats = () =>{
              navigate("/select-seats",{
                  state:{
                      adultCount:state.adultCount,
                      minorCount:state.minorCount,
                      selectedFlight:state.selectedFlight,
                      passenger:passenger,
                      emergencyPassenger:emergencyPassenger,
                      count:count,
                  }
              })
            }
            const handleEmergencyChange = (e) => {
const targetName = e.target.name
                const targetValue = e.target.value;
             if(targetName === "Emergency-First-name" ){
                 setEmergencyPassenger({
                     ...emergencyPassenger,
             ["firstName"]:targetValue
                 })
             }
          else if(targetName === "Emergency-Last-name"){
                setEmergencyPassenger({
                    ...emergencyPassenger,
                    ["lastName"]:targetValue
                })
            }
             else if(targetName === "Emergency-Email"){
                 setEmergencyPassenger({
                     ...emergencyPassenger,
                     ["email"]:targetValue
                 })
             }
             else if(targetName === "Emergency-Phone"){
                 setEmergencyPassenger({
                     ...emergencyPassenger,
                     ["phone"]:targetValue
                 })
             }
             }

            const handleAsPassenger = (e) =>{
              const isChecked = e.target.checked
                const formData = new FormData(e.currentTarget.form)
                const passenger = {
                    firstName:formData.get("First-name"),
                    lastName:formData.get("Last-name"),
                    email:formData.get("Email"),
                    phone:formData.get("Phone"),
                }
                if(isChecked === true){
                    setEmergencyPassenger(passenger)
                }else{
                  setEmergencyPassenger({firstName: "", lastName: "", email: "", phone: "", })
                }
                setSameAsPassenger(isChecked)
}

            return(
                <div className={"container"}>
                <div className="passenger-information">
                    <section className="passenger-information__header">
                        <div className="passenger-information__header__title">
                            <h2>Passenger information</h2>
                            <p>Enter the required information for each traveler and be sure that it exactly matches <br/> the government-issued ID presented at the airport.</p>
                        </div>
                        <form onSubmit={handleSumbit} onChange={ handleFormChange}   className="passenger-information__form">
                            <h4>Passenger 1 (Adult)</h4>
                            <div className="passenger-information__form__field">
                                <div className="passenger-information__form__field__names">
                                    <input name="First-name" type="text" required placeholder="First name*" />
                                    <input name="Middle" type="text" placeholder="Middle" />
                                    <input name="Last-name" type="text" required placeholder="Last name*" />
                                </div>
                                <div className="passenger-information__form__field__suffix-form">
                                    <div className="passenger-information__form__field__suffix">
                                    <input  name="Suffix" type="text" placeholder="Suffix" />
                                    </div>
                                    <div className="passenger-information__form__field__date">
                                        <input name="Birt-date" type="text" required placeholder="Date of birth* "/>
                                        <p>MM/DD/YY</p>
                                    </div>

                                </div>
                                <div className="passenger-information__form__field__emailInfo">
                                    <input name="Email" type="email" required placeholder="Email address*" />
                                    <input name="Phone" type="text" required placeholder="Phone number*" />
                                </div>
                                <div className="passenger-information__form__field__numbers">
                                    <input  name="Redress" type="text" placeholder="Redress" />
                                    <input  name="TravelNumber" type="text" required placeholder="Known traveller number*" />
                                </div>
                                <div className="passenger-information__form__field__form-footer">
                                    <h2>Emergency contact information</h2>
                                    <div className="passenger-information__form__field__form-footer-input-checkbox">
                                        <input onChange={(e)=>handleAsPassenger(e)} checked={sameAsPassenger} type="checkbox"/>
                                        Same as Passenger 1
                                    </div>
                                    <div className="passenger-information__form__field__form-footer-input-name">
                                        <input onChange={(e)=> handleEmergencyChange(e)} name="Emergency-First-name" type="text" required placeholder="First name*" value={emergencyPassenger.firstName} />
                                        <input onChange={(e)=> handleEmergencyChange(e)} name="Emergency-Last-name" type="text" required placeholder="Last name*" value={emergencyPassenger.lastName} />
                                    </div>
                                    <div className="passenger-information__form__field__form-footer-input-email">
                                        <input onChange={(e)=> handleEmergencyChange(e)} name="Emergency-Email" type="email" required placeholder="Email address*" value={emergencyPassenger.email} />
                                        <input  onChange={(e)=> handleEmergencyChange(e)} name="Emergency-Phone" type="text" required placeholder="Phone number*"  value={emergencyPassenger.phone} />
                                    </div>
                                    <div className="passenger-information__form__field__form-footer-bagInformation">
                                        <h2>Bag information</h2>
                                        <p>Each passenger is allowed one free carry-on bag and one personal item. First  <br/> checked bag for each passenger is also free. Second bag check fees are waived for <br/> loyalty program members. See the <span> full bag policy</span>.</p>
                                    </div>
                                </div>
        <div className="passenger-information__checked-bags">
            <div className="passenger-information__checked-bags-columns">
                <div className="passenger-information__checked-bags-firstColumn">
                    <h3>Passenger 1</h3>
                    <p>First Last</p>
                </div>
                <div className="passenger-information__checked-bags-secondColumn">
                    <h3>Checked bags</h3>
                    <div className="passenger-information__checked-bags-buttonColumn">

                        <button onClick={()=> deleteCount()} type="button">-</button>
                        <span>{count}</span>
                        <button onClick={()=> addCount()} type="button">+</button>
                    </div>
                </div>

            </div>
            <div className="passenger-information__checked-bags-saveButtons">
               <span> <button type="submit">Save and close</button></span>
                <button type="button" disabled={!formAccept}  onClick={()=> handleSelectSeats()}>Select seats</button>
            </div>
        </div>
                            </div>
                        </form>
                    </section>

                </div>
                    <div className="passenger-information__ticket">
            <FlightSummary  formAccept={formAccept}
                            handleSelectSeats={handleSelectSeats} selectedFlight={state.selectedFlight} airlineLogo={state.selectedFlight.owner.logo_symbol_url} airline={state.selectedFlight.owner.name} totalCurrency={state.selectedFlight.total_currency} price={state.selectedFlight.total_amount} subTotal={state.selectedFlight.base_amount} taxTotal={state.selectedFlight.tax_amount} departureTime={state.selectedFlight.slices[0].segments[0].departing_at.split("T")[1].split(":").slice([0],[2]).join(":")} arrivalTime={state.selectedFlight.slices[0].segments.at(-1).arriving_at.split("T")[1].split(":").slice(0,2).join(":")} flightDuration={formatDuration(state.selectedFlight.slices[0].duration)} stops={state.selectedFlight.slices[0].segments.length-1}  flightId={state.selectedFlight.id}  flightNumber={state.selectedFlight.slices[0].segments[0].marketing_carrier_flight_number} iataCode={state.selectedFlight.slices[0].segments[0].marketing_carrier.iata_code}  />
                    </div>
                    <div className="passenger-information__bags">
                        <img src={Bags} alt=""/>
                    </div>
        </div>
            )
        }
        export default PassengerInformation;