import "./badge.css";

export interface BadgeProps {
  label: string;
  variant?: "neutral" | "primary" | "info" | "success" | "warning" | "error";
}

export const createBadge = ({ label, variant = "neutral" }: BadgeProps) => {
  const badge = document.createElement("span");
  badge.className = `badge badge--${variant}`;
  badge.textContent = label;
  return badge;
};
