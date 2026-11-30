import { useState } from "react";

import Sidebar from "./WorkoutUI/components/Sidebar.jsx";

import RecordWorkout from "./WorkoutUI/pages/RecordWorkout.jsx";
import WorkoutHistory from "./WorkoutUI/pages/WorkoutHistory.jsx";
import Progress from "./WorkoutUI/pages/Progress.jsx";

import "./WorkoutUI/styles/layout.css";

export default function App() {
    const [currentPage, setCurrentPage] = useState("record");

    return (
        <div className="app-layout">
            <Sidebar
                currentPage={currentPage}
                onNavigate={setCurrentPage}
            />

            <main className="main-content">
                <div hidden={currentPage !== "record"}>
                    <RecordWorkout />
                </div>

                {currentPage === "history" && <WorkoutHistory />}
                {currentPage === "progress" && <Progress />}
            </main>
        </div>
    );
}