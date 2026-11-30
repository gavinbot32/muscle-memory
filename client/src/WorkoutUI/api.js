async function request(endpoint, options = {}) {
    const response = await fetch(`/api${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Request failed.");
    }

    return data;
}

export function getCurrentUser() {
    return request("/user");
}

export function getWorkouts() {
    return request("/workouts");
}

export function saveWorkout(workout) {
    return request("/workouts", {
        method: "POST",
        body: JSON.stringify(workout)
    });
}

export function getProgress() {
    return request("/progress");
}