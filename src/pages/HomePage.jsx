import {useEffect, useState} from "react";
import DefiList from "../components/defis/DefiList.jsx";
import DefiCard from "../components/defis/DefiCard.jsx";

export default function HomePage({profilActif, profils}) {
    const [defis, setDefis] = useState([]);
    const personne = profils.find((profil) =>
        profil.id === profilActif
    );
    useEffect(() => {
        fetch("http://localhost:3001/challenges")
            .then(res => res.json())
            .then(data => {setDefis(data)})
    }, [])

    const mesDefis = defis.filter(d => d.id === profilActif);

    return (
        <main>
            <h1>Mon tableau de bord</h1>
            <p>Espace : {profilActif}</p>
                <section>
                    <h2>Bienvenue </h2>
                    <div className="compteurs">
                        <article>
                            <h3>Mes defis</h3>
                            <DefiCard key={mesDefis.id} {...mesDefis} />
                        </article>
                    </div>
                </section>
        </main>
    )
}