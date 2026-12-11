import "./BadgeItem.css"
export default function BadgeItem({label}) {
    return (
        <article className="badge">
            <h2>{label}</h2>
        </article>
    )
}