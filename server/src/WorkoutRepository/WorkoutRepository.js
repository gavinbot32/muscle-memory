import pool from "./database.js";
import Workout from "../WorkoutService/Workout.js";
import WorkoutHistory from "./WorkoutHistory.js";

export default class WorkoutRepository {

    async saveWorkout(userId, workout) {
        const connection = await pool.getConnection();

        try {
            await connection.beginTransaction();

            const [histories] = await connection.execute(
                "SELECT id FROM workout_histories WHERE user_id = ?",
                [userId]
            );

            if (histories.length === 0) {
                throw new Error("Workout history not found.");
            }

            const historyId = histories[0].id;

            const [workoutResult] = await connection.execute(
                `INSERT INTO workouts (history_id, completed_at)
                 VALUES (?, ?)`,
                [historyId, workout.completedAt]
            );

            const workoutId = workoutResult.insertId;

            for (const exercise of workout.exercises) {
                const [exerciseResult] = await connection.execute(
                    `INSERT INTO exercises (workout_id, name)
                     VALUES (?, ?)`,
                    [workoutId, exercise.name]
                );

                const exerciseId = exerciseResult.insertId;

                for (const set of exercise.sets) {
                    await connection.execute(
                        `INSERT INTO exercise_sets
                         (exercise_id, reps, weight)
                         VALUES (?, ?, ?)`,
                        [exerciseId, set.reps, set.weight]
                    );
                }
            }

            await connection.commit();

            workout.id = workoutId;

            return workout;

        } catch (error) {
            await connection.rollback();
            throw error;

        } finally {
            connection.release();
        }
    }

    async getWorkoutHistory(userId) {
        const [rows] = await pool.execute(
            `SELECT
                w.id AS workout_id,
                w.completed_at,
                e.id AS exercise_id,
                e.name AS exercise_name,
                s.id AS set_id,
                s.reps,
                s.weight
             FROM workout_histories h
             JOIN workouts w ON w.history_id = h.id
             LEFT JOIN exercises e ON e.workout_id = w.id
             LEFT JOIN exercise_sets s ON s.exercise_id = e.id
             WHERE h.user_id = ?
             ORDER BY w.completed_at DESC, w.id DESC, e.id, s.id`,
            [userId]
        );

        const history = new WorkoutHistory(userId);
        const workouts = new Map();
        const exercises = new Map();

        for (const row of rows) {

            if (!workouts.has(row.workout_id)) {
                const workout = new Workout();

                workout.id = row.workout_id;
                workout.completedAt = row.completed_at;

                workouts.set(row.workout_id, workout);
                history.addWorkout(workout);
            }

            const workout = workouts.get(row.workout_id);

            if (row.exercise_id === null) {
                continue;
            }

            if (!exercises.has(row.exercise_id)) {
                const exercise = workout.addExercise(
                    row.exercise_name
                );

                exercises.set(row.exercise_id, exercise);
            }

            const exercise = exercises.get(row.exercise_id);

            if (row.set_id !== null) {
                exercise.addSet(
                    row.reps,
                    Number(row.weight)
                );
            }
        }

        return history;
    }
}