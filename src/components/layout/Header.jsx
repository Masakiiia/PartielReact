import NavBar from "./NavBar.jsx";
import ProfilSelect from "../profils/ProfilSelect.jsx";
import "./Header.css"

export default function Header({profilActif, profils, setProfilActif}) {
    return (
        <header>
            <h1>Ecoda</h1>
            <NavBar />
            <ProfilSelect
                profils={profils}
                valeur={profilActif}
                onChoixChange={setProfilActif}
            />
        </header>
    )
}