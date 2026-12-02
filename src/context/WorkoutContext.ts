import { createContext } from "react";
import { WorkoutDayEntity } from "../mocks/WorkoutsData";
import { WorkoutEntity } from "../types/workout";
type WorkoutContextEntity = {
  workoutHistory: WorkoutDayEntity[];
  setWorkoutHistory: (setWorkoutHistory: WorkoutDayEntity[]) => void;
  addWorkout: (addWorkout: WorkoutEntity) => void;
};
export const workoutContext = createContext<WorkoutContextEntity | null>(null);
