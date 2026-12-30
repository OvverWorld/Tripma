import "../../../styles/Header.scss";
import Wordmark from "../../../assets/Wordmark.svg";
import google from "../../../assets/google.svg"
import apple from "../../../assets/apple mac.svg"
import facebook from "../../../assets/facebook.svg"
import {useState} from "react";
import {ChevronUp,ChevronDown,Menu,X}  from "lucide-react"
function Header() {
    const[isModalOpen, setIsModalOpen] = useState(false);
    const[username, setUsername] = useState(null);
    const[isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const handleSumbit = (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const email = formData.get("email");
        const result = email.split("@");
       const name = result[0];
       setUsername(name)
        setIsModalOpen(false);
    }
    const handleLogout = () => {
        setUsername(null);
        setIsUserMenuOpen(false);
    };

    return (
        <header className="header">
            <div className={"header__promotion"}>
                <p className={"header__promotion-desktop"}>Join Tripma today and save up to 20% on your flight using code TRAVEL at checkout. Promotion valid for new users only.</p>
                <p  className={"header__promotion-mobile"}>Join Tripma now and save 20% </p>
            </div>
            <div className={"header__main"}>
                <div className={"header__mobile-right"}>
                    <button type={"button"} className={"header__menu-toggle"} onClick={()=> setIsMobileMenuOpen(prev => !prev)}>{isMobileMenuOpen ? (<X/>):(<Menu/>)}</button>
                    <a href="/" className={"header__logo-img" }>
                        <img src={Wordmark} alt="Trimpa-logo"/>
                    </a>
                </div>

<div className={isMobileMenuOpen === true ? "header__right header__right--open":"header__right" }>

                <nav className={"header__nav"}>
              <span><a href="/">Flights</a></span>
                    <a href="/">Hotels</a>
                    <a href="/">Packages</a>
                </nav>
    {isMobileMenuOpen && (
        <div className={"header__mobile-burger--menu"}>
            <button className={"header__mobile-sign-in"}>Sign in</button>
            <nav className={"header__mobile-nav"}>
                <span><a href="/">Flights</a></span>
                <a href="/">Hotels</a>
                <a href="/">Packages</a>
            </nav>
        </div>
    )}

                <div className={"header__actions"}>
                  <button className={"header__sign-in"}>Sign in</button>
                 <span>{
                     username ? (
                         <button type={"button"} className={"header__avatar"} onClick={() => setIsUserMenuOpen(prev => !prev)}>{username[0].toUpperCase()} {isUserMenuOpen ? (

                             <ChevronUp />): (<ChevronDown />) }</button>
                     ) : (
                         <button type={"button"} onClick={()=> setIsModalOpen(true)}>Sign up</button>
                     )
                 }</span>
                    {isUserMenuOpen && (
<div>
    <button type={"button"} onClick={handleLogout}>Log out</button>
</div>
                    )}
                </div>
    {isModalOpen && (
        <div className={"header__modal-overlay"} onClick={()=>setIsModalOpen(false)}>
            <div className={"header__sign-up-modal"} onClick={(event)=>event.stopPropagation()}>
                <div className="header__sign-up-modal-up">
                <h2>Sign up for Tripma</h2>
                    <button  type={"button"} onClick={()=> setIsModalOpen(false)}>×</button>
                </div>
                <p>Tripma is totally free to use. Sign up using your email <br/> address or phone number below to get started.</p>
                <form action="" onSubmit={handleSumbit}>
                    <input  name={"email"} type="email" required placeholder={"Email or phone number"}/>
                    <input   name={"password"}  type="password" required placeholder={"Password"}/>
                    <label htmlFor="agree">
                        <input type="checkbox" required id={"agree"} />
                       <div>I agree to the <span>terms and conditions</span></div>
                    </label>
                    <label htmlFor={"deal-alerts"}>
                        <input type="checkbox"  id={"deal-alerts"} />
                        Send me the latest deal alerts
                    </label>
                    <button type={"submit"} className={"header__create-account"}>Create account</button>
       <div className={"header__other-variables"}>
           <span></span>  <p>or</p> <span></span>
       </div>
<div className={ "header__social-button"}>
                    <button type={"button"}>
                        <img src={google} alt="google-icon"/>
                        Continue with Google</button>
                    <button type={"button"}>
                        <img src={apple} alt="apple-icon"/>
                        Continue with Apple</button>
                    <button type={"button"}>
                        <img src={facebook} alt="facebook-icon"/>
                        Continue with Facebook</button>
</div>
                </form>
            </div>
        </div>
    )}
</div>
            </div>
        </header>
    )
}
export default Header