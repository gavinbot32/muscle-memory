import { useEffect, useState } from "react";
import { getWorkouts } from "../api.js";

import "../styles/history.css";

function calculateVolume(workout) {
    return workout.exercises.reduce(
        (total, exercise) =>
            total + exercise.sets.reduce(
                (subtotal, set) => subtotal + set.weight * set.reps,
                0
            ),
        0
    );
}

function calculateTotalSets(workout) {
    return workout.exercises.reduce(
        (total, exercise) => total + exercise.sets.length,
        0
    );
}

function formatDate(date) {
    return new Date(date).toLocaleDateString(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
    });
}

function formatTime(date) {
    return new Date(date).toLocaleTimeString(undefined, {
        hour: "numeric",
        minute: "2-digit"
    });
}

function WorkoutEntry({ workout }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <article className="history-entry">
            <button
                className="history-entry-header"
                onClick={() => setExpanded(previous => !previous)}
                aria-expanded={expanded}
            >
                <div className="history-entry-date">
                    <h2>{formatDate(workout.completedAt)}</h2>

                    <span className="secondary-text">
                        {formatTime(workout.completedAt)}
                    </span>
                </div>

                <div className="history-entry-summary">
                    <span>
                        {workout.exercises.length} exercises
                    </span>

                    <span>
                        {calculateTotalSets(workout)} sets
                    </span>

                    <strong>
                        {calculateVolume(workout).toLocaleString()} lbs
                    </strong>
                </div>

                <span className="history-expand">
                    {expanded ? "Collapse" : "Details"}
                </span>
            </button>

            {expanded && (
                <div className="history-entry-content">
                    {workout.exercises.map((exercise, index) => (
                        <section
                            className="history-exercise"
                            key={index}
                        >
                            <h3>{exercise.name}</h3>

                            <table className="history-set-table">
                                <thead>
                                    <tr>
                                        <th>Set</th>
                                        <th>Weight (lbs)</th>
                                        <th>Reps</th>
                                        <th>Volume (lbs)</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {exercise.sets.map((set, index) => (
                                        <tr key={index}>
                                            <td>{index + 1}</td>
                                            <td>{set.weight}</td>
                                            <td>{set.reps}</td>
                                            <td>
                                                {(set.weight * set.reps)
                                                    .toLocaleString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </section>
                    ))}
                </div>
            )}
        </article>
    );
}

export default function WorkoutHistory() {
    const [workouts, setWorkouts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function loadWorkouts() {
            try {
                const data = await getWorkouts();

                if (!cancelled) {
                    setWorkouts(data);
                }
            } catch (error) {
                if (!cancelled) {
                    setError(error.message);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadWorkouts();

        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <section className="page">
            <header className="page-header">
                <h1>Workout History</h1>

                <p className="secondary-text">
                    {loading
                        ? "Loading workouts..."
                        : error
                            ? "Unable to load workouts"
                            : `${workouts.length} completed workouts`}
                </p>
            </header>

            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}

            {!loading && !error && workouts.length === 0 && (
                <div className="history-empty">
                    <h2>No completed workouts</h2>

                    <p className="secondary-text">
                        Your workouts will appear here once saved.
                    </p>
                </div>
            )}

            <div className="history-list">
                {workouts.map(workout => (
                    <WorkoutEntry
                        key={workout.id}
                        workout={workout}
                    />
                ))}
            </div>
        </section>
    );
}