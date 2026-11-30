import pool from "./database.js";
import { readFile } from "node:fs/promises";

async function executeSqlFile(path) {
    const sql = await readFile(
        new URL(path, import.meta.url),
        "utf8"
    );

    const statements = sql
        .split(";")
        .map(statement => statement.trim())
        .filter(statement => statement.length > 0);

    for (const statement of statements) {
        await pool.query(statement);
    }
}

try {
    await executeSqlFile("../../../database/schema.sql");
    console.log("Database schema initialized successfully!");

    await executeSqlFile("../../../database/seed.sql");
    console.log("Database seeded successfully!");

    const [tables] = await pool.query("SHOW TABLES");
    const [users] = await pool.query("SELECT * FROM users");
    const [histories] = await pool.query(
        "SELECT * FROM workout_histories"
    );

    console.log("Database tables:");
    console.table(tables);

    console.log("Users:");
    console.table(users);

    console.log("Workout histories:");
    console.table(histories);

} catch (error) {
    console.error("Database initialization failed:", error);
    process.exitCode = 1;
} finally {
    await pool.end();
}