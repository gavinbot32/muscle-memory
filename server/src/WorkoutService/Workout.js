import Exercise from "./Exercise.js";

export default class Workout {
    constructor() {
        this.id = null;
        this.exercises = [];
        this.completedAt = null;
    }

    addExercise(name) {
        const exercise = new Exercise(name);
        this.exercises.push(exercise);
        return exercise;
    }

    saveWorkout() {
        if (this.exercises.length === 0) {
            throw new Error(
                "A workout must contain at least one exercise."
            );
        }

        for (const exercise of this.exercises) {
            if (exercise.sets.length === 0) {
                throw new Error(
                    `${exercise.name} must contain at least one set.`
                );
            }

            for (const set of exercise.sets) {
                set.validateSet();
            }
        }

        this.completedAt = new Date();
    }

    calculateVolume() {
        return this.exercises.reduce(
            (total, exercise) => total + exercise.calculateVolume(),
            0
        );
    }
}