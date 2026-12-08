import "./StatCard.css";
import { ActivityType } from "../../types/activity";
import { ReactNode } from "react";
export function StatCard({
  icon,
  value,
  label,
  unit,
  statProgress,
  widthPercent,
  goalText,
  trendText,
  type,
  variant,
}: {
  icon: ReactNode;
  value: string | number;
  label: string;
  unit?: string;
  statProgress?: number;
  widthPercent?: number;
  goalText?: string;
  trendText: string;
  type: ActivityType;
  variant?: "horizontal";
}) {
  const progress = statProgress ?? 0;
  const statusClass =
    progress > 0 ? "positive" : progress < 0 ? "negative" : "neutral";

  return (
    <div
      className={`stat-card ${type.toLowerCase()} ${variant ? variant : ""} `}
    >
      <div className="stat-icon">{icon}</div>

      <div className="stat-info">
        <div className="stat-value">
          <span className="number">{value}</span>
          <span className="unit">{unit}</span>
        </div>
        <div className="stat-label">{label}</div>
      </div>

      {variant !== "horizontal" && (
        <div className={`stat-progress-track`}>
          <div
            className="stat-progress-fill"
            style={{ width: `${widthPercent}%` }}
          ></div>
        </div>
      )}
      <div className="stat-meta">
        {goalText}
        {goalText && trendText && <span> · </span>}
        <span className={statusClass}> {trendText} </span>{" "}
        {variant !== "horizontal" && <span> </span>}
      </div>
    </div>
  );
}
