import { useState, useEffect } from "react";

export default function App() {
    const [status, setStatus] = useState("Connecting..."); //[Current state, func to update state]

    useEffect(() => {
      //side effect
        fetch("/api/health")
            .then(response => response.json())
            .then(data => setStatus(data.message))
            .catch(error => {
                console.error(error);
                setStatus("Failed to connect to backend");
            });
    }, []);

    return (
        <div>
            <h1>Muscle Memory</h1>
            <p>{status}</p>
        </div>
    );
}