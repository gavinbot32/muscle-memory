export default class WorkoutHistory {
    constructor(userId) {
        this.userId = userId;
        this.workouts = [];
    }

    addWorkout(workout) {
        this.workouts.push(workout);
    }

    getWorkouts() {
        return this.workouts;
    }
}