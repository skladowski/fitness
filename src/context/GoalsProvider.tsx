import { useState, ReactNode } from "react";
import { GoalContext } from "./GoalContext";
import { Goals } from "../mocks/GoalsData";
import { GoalType } from "../types/goal";
export function GoalsProvider({ children }: { children: ReactNode }) {
  const [goal, setGoal] = useState<Record<GoalType, number>>(() => {
    const saved = localStorage.getItem("goals");
    return saved ? JSON.parse(saved) : Goals;
  });
  return (
    <GoalContext.Provider value={{ goal, setGoal }}>
      {children}
    </GoalContext.Provider>
  );
}
