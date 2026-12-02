import { createContext } from "react";
import { GoalType } from "../types/goal";
type GoalContextEntity = {
  goal: Record<GoalType, number>;
  setGoal: (setGoals: Record<GoalType, number>) => void;
};
export const GoalContext = createContext<GoalContextEntity | null>(null);
