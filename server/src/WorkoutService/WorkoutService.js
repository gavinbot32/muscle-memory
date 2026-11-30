import Workout from "./Workout.js";
import WorkoutRepository from "../WorkoutRepository/WorkoutRepository.js";

export default class WorkoutService {
    constructor() {
        this.repository = new WorkoutRepository();
    }

    async saveWorkout(userId, workoutData) {
        const workout = new Workout();

        if (!Array.isArray(workoutData.exercises)) {
            throw new Error("Exercises must be an array.");
        }

        for (const exerciseData of workoutData.exercises) {
            const exercise = workout.addExercise(exerciseData.name);

            if (!Array.isArray(exerciseData.sets)) {
                throw new Error("Sets must be an array.");
            }

            for (const setData of exerciseData.sets) {
                exercise.addSet(setData.reps, setData.weight);
            }
        }

        workout.saveWorkout();

        return await this.repository.saveWorkout(userId, workout);
    }

    async getWorkoutHistory(userId) {
        return await this.repository.getWorkoutHistory(userId);
    }
}