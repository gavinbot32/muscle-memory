export default function SetRow({
    set,
    index,
    onChange,
    onRemove
}) {
    return (
        <div className="set-row">
            <span className="set-number">
                {index + 1}
            </span>

            <input
                type="number"
                min="0"
                step="0.01"
                placeholder="0"
                aria-label={`Set ${index + 1} weight`}
                value={set.weight}
                onChange={event =>
                    onChange("weight", event.target.value)
                }
            />

            <input
                type="number"
                min="1"
                step="1"
                placeholder="0"
                aria-label={`Set ${index + 1} repetitions`}
                value={set.reps}
                onChange={event =>
                    onChange("reps", event.target.value)
                }
            />

            <button
                type="button"
                className="remove-button"
                onClick={onRemove}
                aria-label={`Remove set ${index + 1}`}
            >
                &times;
            </button>
        </div>
    );
}