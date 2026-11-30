import ExerciseSet from "./ExerciseSet.js";

export default class Exercise {
    constructor(name) {
        if (typeof name !== "string" || !name.trim()) {
            throw new Error("Exercise name is required.");
        }

        this.name = name.trim();
        this.sets = [];
    }

    addSet(reps, weight) {
        const set = new ExerciseSet(reps, weight);
        this.sets.push(set);
        return set;
    }

    getMaxWeight() {
        if (this.sets.length === 0) {
            return 0;
        }

        return Math.max(...this.sets.map(set => set.weight));
    }

    calculateVolume() {
        return this.sets.reduce(
            (total, set) => total + set.calculateVolume(),
            0
        );
    }
}