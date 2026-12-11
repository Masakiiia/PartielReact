export default function DefiFilter({defis, onDifficultyChange}) {
    return (
        <div className="controls">
            <label htmlFor="difficulty">Difficulté</label>
            <select
                id="difficulty"
                value={defis}
                onChange={(e) => onDifficultyChange(e.target.value)}
            >
                <option value="Toutes">Toutes</option>
                <option value="facile">Facile</option>
                <option value="moyen">Moyen</option>
                <option value="ambitieux">Ambitieux</option>
            </select>
        </div>
    )
}