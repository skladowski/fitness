import { useState } from "react";
import { GoalContext } from "./GoalContext";
import { Goals } from "../mocks/GoalsData";
export function GoalsProvider({ children }) {
  const [goal, setGoal] = useState(
    localStorage.getItem("goals")
      ? JSON.parse(localStorage.getItem("goals"))
      : Goals,
  );
  return (
    <GoalContext.Provider value={{ goal, setGoal }}>
      {children}
    </GoalContext.Provider>
  );
}
