import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./WorkoutRepository/database.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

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

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});