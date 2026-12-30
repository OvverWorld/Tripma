import Header from "./Components/HomePage/Header/Header.jsx";
import Hero from "./Components/HomePage/Hero/Hero.jsx";
import FlightDeals from "./Components/HomePage/FlightDeals/FlightDeals.jsx";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import FlightPage from "./Components/HomePage/FlightPage/FlightPage.jsx";
import PassengerInformation from "./Components/HomePage/PassengerInformation/PassengerInformation.jsx"

function App() {
    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<> <Header/> <Hero/> </>} />
                    <Route  path="/flights" element={<> <Header/> <FlightPage/>  </>}/>
                    <Route path ="/passenger-information" element={<><Header/> <PassengerInformation/>   </>}/>

                </Routes>
            </BrowserRouter>

        </div>
    )
}

export default App