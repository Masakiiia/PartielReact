import {NavLink} from "react-router";

export default function PageNotFound() {
    return (
        <main>
            <h1>Page non trouvée</h1>
            <NavLink to="/">Retourner au tableau de bord</NavLink>
        </main>
    )
}