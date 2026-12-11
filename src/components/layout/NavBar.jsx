import { NavLink } from "react-router";
import "./NavBar.css"

export default function NavBar() {
    return (
        <nav className="navbar" aria-label="Navigation principale">
            <ul>
                <li><NavLink to="/" end>Accueil</NavLink></li>
                <li><NavLink to="/defis">Mes defis</NavLink></li>
                <li><NavLink to="/badges">Mes badges</NavLink></li>
            </ul>
        </nav>
    )
}