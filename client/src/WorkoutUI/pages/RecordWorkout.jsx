import { useState } from "react";

import ExerciseEditor from "../components/ExerciseEditor.jsx";
import { saveWorkout } from "../api.js";

import "../styles/workout.css";

function createSet() {
    return {
        id: crypto.randomUUID(),
        weight: "",
        reps: ""
    };
}

function createExercise() {
    return {
        id: crypto.randomUUID(),
        name: "",
        sets: [createSet()]
    };
}

export default function RecordWorkout() {
    const [exercises, setExercises] = useState([]);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    function addExercise() {
        const exercise = createExercise();

        setExercises(previous => [
            ...previous,
            exercise
        ]);

        setMessage("");
    }

    function removeExercise(exerciseId) {
        setExercises(previous =>
            previous.filter(exercise =>
                exercise.id !== exerciseId
            )
        );
    }

    function updateExercise(exerciseId, updater) {
        setExercises(previous =>
            previous.map(exercise =>
                exercise.id === exerciseId
                    ? updater(exercise)
                    : exercise
            )
        );
    }

    function updateExerciseName(exerciseId, name) {
        updateExercise(exerciseId, exercise => ({
            ...exercise,
            name
        }));
    }

    function addSet(exerciseId) {
    updateExercise(exerciseId, exercise => {
        const previousSet = exercise.sets.at(-1);

        const set = {
            ...createSet(),
            weight: previousSet?.weight ?? "",
            reps: previousSet?.reps ?? ""
        };

        return {
            ...exercise,
            sets: [...exercise.sets, set]
        };
    });
}

    function removeSet(exerciseId, setId) {
        updateExercise(exerciseId, exercise => ({
            ...exercise,
            sets: exercise.sets.filter(set =>
                set.id !== setId
            )
        }));
    }

    function updateSet(exerciseId, setId, field, value) {
        updateExercise(exerciseId, exercise => ({
            ...exercise,
            sets: exercise.sets.map(set =>
                set.id === setId
                    ? { ...set, [field]: value }
                    : set
            )
        }));
    }

    function calculateVolume() {
        let volume = 0;

        for (const exercise of exercises) {
            for (const set of exercise.sets) {
                const weight = Number(set.weight);
                const reps = Number(set.reps);

                if (
                    Number.isFinite(weight) &&
                    weight >= 0 &&
                    Number.isInteger(reps) &&
                    reps > 0
                ) {
                    volume += weight * reps;
                }
            }
        }

        return volume;
    }

    async function finishWorkout() {
        setError("");
        setMessage("");

        try {
            if (exercises.length === 0) {
                throw new Error(
                    "Add at least one exercise."
                );
            }

            const workout = {
                exercises: exercises.map(exercise => {
                    if (!exercise.name.trim()) {
                        throw new Error(
                            "Every exercise needs a name."
                        );
                    }

                    if (exercise.sets.length === 0) {
                        throw new Error(
                            `${exercise.name} needs at least one set.`
                        );
                    }

                    return {
                        name: exercise.name.trim(),
                        sets: exercise.sets.map(set => {
                            if (
                                set.weight.trim() === "" ||
                                set.reps.trim() === ""
                            ) {
                                throw new Error(
                                    "Enter a weight and rep count for every set."
                                );
                            }

                            return {
                                weight: Number(set.weight),
                                reps: Number(set.reps)
                            };
                        })
                    };
                })
            };

            setSaving(true);

            await saveWorkout(workout);

            setExercises([]);
            setMessage("Workout saved successfully.");

        } catch (error) {
            setError(error.message);

        } finally {
            setSaving(false);
        }
    }

    const totalSets = exercises.reduce(
        (total, exercise) => total + exercise.sets.length,
        0
    );

    return (
        <section className="page">
            <header className="page-header">
                <h1>Record Workout</h1>

                <p className="secondary-text">
                    {new Date().toLocaleDateString(undefined, {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        year: "numeric"
                    })}
                </p>
            </header>

            {message && (
                <p className="success-message" role="status">
                    {message}
                </p>
            )}

            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}

            <fieldset
                className="workout-fields"
                disabled={saving}
            >
                {exercises.length === 0 && (
                    <div className="empty-workout">
                        <h2>No exercises added</h2>

                        <p className="secondary-text">
                            Add an exercise to begin your workout.
                        </p>
                    </div>
                )}

                <div className="exercise-list">
                    {exercises.map((exercise, index) => (
                        <ExerciseEditor
                            key={exercise.id}
                            exercise={exercise}
                            index={index}
                            onNameChange={name =>
                                updateExerciseName(exercise.id, name)
                            }
                            onAddSet={() => addSet(exercise.id)}
                            onUpdateSet={(setId, field, value) =>
                                updateSet(
                                    exercise.id,
                                    setId,
                                    field,
                                    value
                                )
                            }
                            onRemoveSet={setId =>
                                removeSet(exercise.id, setId)
                            }
                            onRemoveExercise={() =>
                                removeExercise(exercise.id)
                            }
                        />
                    ))}
                </div>

                <button
                    className="add-exercise-button"
                    onClick={addExercise}
                >
                    + Add exercise
                </button>
            </fieldset>

            <div className="workout-footer">
                <div className="workout-summary">
                    <div>
                        <span className="secondary-text">
                            Exercises
                        </span>
                        <strong>{exercises.length}</strong>
                    </div>

                    <div>
                        <span className="secondary-text">
                            Sets
                        </span>
                        <strong>{totalSets}</strong>
                    </div>

                    <div>
                        <span className="secondary-text">
                            Total volume
                        </span>
                        <strong>
                            {calculateVolume().toLocaleString()} lbs
                        </strong>
                    </div>
                </div>

                <button
                    className="primary-button"
                    disabled={saving || exercises.length === 0}
                    onClick={finishWorkout}
                >
                    {saving ? "Saving..." : "Finish workout"}
                </button>
            </div>
        </section>
    );
}