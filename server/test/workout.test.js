import test from "node:test";
import assert from "node:assert/strict";
import ExerciseSet from "../src/WorkoutService/ExerciseSet.js";
import Exercise from "../src/WorkoutService/Exercise.js";
import Workout from "../src/WorkoutService/Workout.js";
import WorkoutHistory from "../src/WorkoutRepository/WorkoutHistory.js";

test("UT-1: Valid set calculates volume", () => {
    const set = new ExerciseSet(5, 100);
    assert.equal(set.calculateVolume(), 500);
});

test("UT-2: Negative weight is rejected", () => {
    assert.throws(() => new ExerciseSet(5, -1));
});

test("UT-3: Invalid reps are rejected", () => {
    assert.throws(() => new ExerciseSet(0, 100));
    assert.throws(() => new ExerciseSet(-1, 100));
    assert.throws(() => new ExerciseSet(2.5, 100));
});

test("UT-4: Exercise stores sets and calculates volume", () => {
    const exercise = new Exercise("Bench Press");
    exercise.addSet(5, 100);
    exercise.addSet(5, 110);

    assert.equal(exercise.sets.length, 2);
    assert.equal(exercise.getMaxWeight(), 110);
    assert.equal(exercise.calculateVolume(), 1050);
});

test("UT-5: Valid workout can be completed", () => {
    const workout = new Workout();
    workout.addExercise("Bench Press").addSet(5, 100);
    workout.saveWorkout();

    assert.ok(workout.completedAt instanceof Date);
    assert.equal(workout.calculateVolume(), 500);
});

test("UT-6: Empty workout cannot be completed", () => {
    const workout = new Workout();
    assert.throws(() => workout.saveWorkout());
});

test("UT-7: Exercise without sets prevents completion", () => {
    const workout = new Workout();
    workout.addExercise("Squat");
    assert.throws(() => workout.saveWorkout());
});

test("UT-8: Workout history retains workouts", () => {
    const workout = new Workout();
    workout.addExercise("Squat").addSet(10, 150);
    workout.saveWorkout();

    const history = new WorkoutHistory(1);
    history.addWorkout(workout);

    assert.equal(history.getWorkouts().length, 1);
    assert.equal(history.getWorkouts()[0], workout);
});