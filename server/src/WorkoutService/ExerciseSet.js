export default class ExerciseSet {
    constructor(reps, weight) {
        this.reps = reps;
        this.weight = weight;

        this.validateSet();
    }

    validateSet() {
        if (!Number.isInteger(this.reps) || this.reps <= 0) {
            throw new Error("Reps must be a positive integer.");
        }

        if (!Number.isFinite(this.weight) || this.weight < 0) {
            throw new Error("Weight must be a non-negative number.");
        }

        return true;
    }

    calculateVolume() {
        return this.reps * this.weight;
    }
}