import "./DefiCard.css"

export default function DefiCard({title, difficulty, points, description}) {
    return (
        <>
            <article>
                <div className="defi-card">
                    <h2>{title}</h2>
                    <p><strong>{difficulty}</strong></p>
                    <p>{points}</p>
                    <p>{description}</p>
                </div>
            </article>
        </>
    )
}