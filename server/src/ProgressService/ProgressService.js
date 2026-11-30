import WorkoutRepository from "../WorkoutRepository/WorkoutRepository.js";

export default class ProgressService {
    constructor() {
        this.repository = new WorkoutRepository();
    }

    async getStatistics(userId) {
        const history = await this.repository.getWorkoutHistory(userId);
        const workouts = history.getWorkouts();

        let totalVolume = 0;
        let totalSets = 0;
        let totalReps = 0;

        const personalRecords = new Map();

        for (const workout of workouts) {
            totalVolume += workout.calculateVolume();

            for (const exercise of workout.exercises) {
                totalSets += exercise.sets.length;

                for (const set of exercise.sets) {
                    totalReps += set.reps;
                }

                const currentRecord =
                    personalRecords.get(exercise.name) ?? 0;

                personalRecords.set(
                    exercise.name,
                    Math.max(currentRecord, exercise.getMaxWeight())
                );
            }
        }

        return {
            totalWorkouts: workouts.length,
            totalVolume,
            totalSets,
            totalReps,
            personalRecords: Object.fromEntries(personalRecords)
        };
    }
}