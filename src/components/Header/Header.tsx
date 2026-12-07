import "./Header.css";
import { ReactNode } from "react";
export function Header({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="header">
      <div className="header-left">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="header-right">
        <div className="badge-dot"></div>
        {children}
      </div>
    </div>
  );
}
