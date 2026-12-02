import logo from "../../assets/logo.png"
import { Link } from "react-router-dom"
import "./style.css"
function Header() {
    return(
        <div id="Header-main">
            <div id="Header-main-col-1">
                <img src={logo} id="Header-logo"/>
                <hr id="Header-col-1-hr"/>
                <span id="Header-AutoHubText">Auto<span id="Header-HubText">Hub</span></span>
            </div>
            <div id="Header-main-col-2">
                <div className="Links-Borda">
                    <Link className="Header-Links" to="/">Inicio</Link>
                </div>
            </div>
        </div>
    )
}
export default Header