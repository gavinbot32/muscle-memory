import User from "./User.js";
import WorkoutRepository from "../WorkoutRepository/WorkoutRepository.js";

export default class UserService {
    constructor() {
        this.repository = new WorkoutRepository();
    }

    getCurrentUser() {
        return new User(1, "Demo User");
    }

    async getWorkoutHistory() {
        const user = this.getCurrentUser();

        return await this.repository.getWorkoutHistory(user.id);
    }
}