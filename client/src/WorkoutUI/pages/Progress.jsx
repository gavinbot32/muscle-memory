import { useEffect, useState } from "react";
import { getProgress } from "../api.js";

import "../styles/progress.css";

export default function Progress() {
    const [statistics, setStatistics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function loadStatistics() {
            try {
                const data = await getProgress();

                if (!cancelled) {
                    setStatistics(data);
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

        loadStatistics();

        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <section className="page">
            <header className="page-header">
                <h1>Progress</h1>

                <p className="secondary-text">
                    Statistics from your completed workouts.
                </p>
            </header>

            {loading && (
                <p className="secondary-text">
                    Loading statistics...
                </p>
            )}

            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}

            {statistics && (
                <>
                    <div className="statistics-grid">
                        <Statistic
                            label="Total workouts"
                            value={statistics.totalWorkouts}
                        />

                        <Statistic
                            label="Total sets"
                            value={statistics.totalSets}
                        />

                        <Statistic
                            label="Total repetitions"
                            value={statistics.totalReps}
                        />

                        <Statistic
                            label="Total volume"
                            value={statistics.totalVolume}
                            unit="lbs"
                        />
                    </div>

                    <section className="personal-records">
                        <h2>Personal Records</h2>

                        <p className="secondary-text">
                            Maximum recorded weight for each exercise.
                        </p>

                        {Object.keys(statistics.personalRecords).length === 0
                            ? (
                                <p className="records-empty secondary-text">
                                    No personal records yet.
                                </p>
                            )
                            : (
                                <table className="records-table">
                                    <thead>
                                        <tr>
                                            <th>Exercise</th>
                                            <th>Max weight (lbs)</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {Object.entries(statistics.personalRecords)
                                            .sort(([a], [b]) => a.localeCompare(b))
                                            .map(([name, weight]) => (
                                                <tr key={name}>
                                                    <td>{name}</td>
                                                    <td>{weight.toLocaleString()}</td>
                                                </tr>
                                            ))}
                                    </tbody>
                                </table>
                            )
                        }
                    </section>
                </>
            )}
        </section>
    );
}

function Statistic({ label, value, unit }) {
    return (
        <div className="statistic">
            <span className="statistic-label">
                {label}
            </span>

            <div className="statistic-value">
                {value.toLocaleString()}

                {unit && (
                    <span className="statistic-unit">
                        {unit}
                    </span>
                )}
            </div>
        </div>
    );
}