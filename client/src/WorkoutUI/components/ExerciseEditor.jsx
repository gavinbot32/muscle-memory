import SetRow from "./SetRow.jsx";

export default function ExerciseEditor({
    exercise,
    index,
    onNameChange,
    onAddSet,
    onUpdateSet,
    onRemoveSet,
    onRemoveExercise
}) {
    return (
        <section className="exercise-editor">
            <div className="exercise-header">
                <input
                    className="exercise-name"
                    type="text"
                    placeholder="Exercise name"
                    aria-label={`Exercise ${index + 1} name`}
                    maxLength={100}
                    value={exercise.name}
                    onChange={event =>
                        onNameChange(event.target.value)
                    }
                />

                <button
                    className="text-button danger-button"
                    onClick={onRemoveExercise}
                >
                    Remove exercise
                </button>
            </div>

            <div className="set-table">
                <div className="set-table-header">
                    <span>Set</span>
                    <span>Weight (lbs)</span>
                    <span>Reps</span>
                    <span></span>
                </div>

                {exercise.sets.map((set, index) => (
                    <SetRow
                        key={set.id}
                        set={set}
                        index={index}
                        onChange={(field, value) =>
                            onUpdateSet(set.id, field, value)
                        }
                        onRemove={() => onRemoveSet(set.id)}
                    />
                ))}
            </div>

            <button
                className="text-button add-set-button"
                onClick={onAddSet}
            >
                + Add set
            </button>
        </section>
    );
}