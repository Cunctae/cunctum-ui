import "./alert.css";

export interface AlertProps {
  variant?: "info" | "success" | "warning" | "error";
  title: string;
  description?: string;
}

export const createAlert = ({ variant = "info", title, description }: AlertProps) => {
  const alert = document.createElement("div");
  alert.className = `alert alert--${variant}`;
  alert.role = variant === "error" || variant === "warning" ? "alert" : "status";

  const heading = document.createElement("strong");
  heading.className = "alert__title";
  heading.textContent = title;
  alert.append(heading);

  if (description) {
    const text = document.createElement("p");
    text.className = "alert__description";
    text.textContent = description;
    alert.append(text);
  }
  return alert;
};
