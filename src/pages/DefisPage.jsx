import {useEffect, useState} from "react";
import DefiList from "../components/defis/DefiList.jsx";
import DefiFilter from "../components/defis/DefiFilter.jsx";

export default function DefisPage() {
    const [defis, setDefis] = useState([]);
    const [difficulty, setDifficulty] = useState("Toutes");
    const filteredDefis = difficulty === "Toutes" ? defis : defis.filter((d) => d.difficulty === difficulty);
    useEffect(() => {
        fetch("http://localhost:3001/challenges")
            .then(res => res.json())
            .then(data => {setDefis(data)})
    }, [])
    return (
        <>
            <main>
                <h1>Mes Defis</h1>
                <DefiFilter difficulty={defis} onDifficultyChange={setDifficulty} />
                <DefiList defis={filteredDefis} />
            </main>
        </>
    )
}