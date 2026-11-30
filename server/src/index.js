import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./WorkoutRepository/database.js";
import WorkoutService from "./WorkoutService/WorkoutService.js";
import UserService from "./UserService/UserService.js";
import ProgressService from "./ProgressService/ProgressService.js";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const workoutService = new WorkoutService();
const userService = new UserService();
const progressService = new ProgressService();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({
        status: "online",
        message: "Muscle Memory API is running"
    });
});

app.get("/api/health/database", async (req, res) => {
    try {
        await pool.query("SELECT 1");

        res.json({
            status: "online",
            message: "Database connection successful"
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            status: "offline",
            message: "Database connection failed"
        });
    }
});

app.get("/api/user", (req, res) => {
    res.json(userService.getCurrentUser());
});

app.post("/api/workouts", async (req, res) => {
    const user = userService.getCurrentUser();

    try {
        const workout = await workoutService.saveWorkout(
            user.id,
            req.body
        );

        res.status(201).json(workout);

    } catch (error) {
        if (error.code) {
            console.error(error);

            return res.status(500).json({
                error: "Unable to save workout."
            });
        }

        res.status(400).json({
            error: error.message
        });
    }
});

app.get("/api/workouts", async (req, res) => {
    try {
        const history = await userService.getWorkoutHistory();

        res.json(history.getWorkouts());

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Unable to retrieve workout history."
        });
    }
});

app.get("/api/progress", async (req, res) => {
    try {
        const user = userService.getCurrentUser();

        const statistics = await progressService.getStatistics(
            user.id
        );

        res.json(statistics);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Unable to retrieve progress statistics."
        });
    }
});

const __dirname = path.dirname(fileURLToPath(import.meta.url));

if (process.env.NODE_ENV === "production") {
    const clientPath = path.resolve(
        __dirname,
        "../../client/dist"
    );

    app.use(express.static(clientPath));

    app.get("/{*splat}", (req, res) => {
        res.sendFile(path.join(clientPath, "index.html"));
    });
}

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});