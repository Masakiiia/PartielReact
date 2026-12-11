import DefiCard from "./DefiCard.jsx";
import "./DefiList.css"


export default function DefiList({defis}) {
    return (
        <section className="defi-list" aria-label="Defis">
            {defis.map((defi) => (
                <DefiCard key={defi.id} {...defi} />
            ))}
        </section>
    )
}