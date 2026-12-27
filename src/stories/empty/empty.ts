import "./empty.css";
import { createIcon } from "../icon/icon";
import type { IconName } from "../icon/icon.paths";

export interface EmptyProps {
  title: string;
  description?: string;
  icon?: IconName;
}

export const createEmpty = ({ title, description, icon = "archive" }: EmptyProps) => {
  const empty = document.createElement("div");
  empty.className = "empty";

  const badge = document.createElement("div");
  badge.className = "empty__icon";
  badge.append(createIcon({ name: icon, width: "24", height: "24" }));

  const heading = document.createElement("strong");
  heading.className = "empty__title";
  heading.textContent = title;

  empty.append(badge, heading);
  if (description) {
    const text = document.createElement("p");
    text.className = "empty__description";
    text.textContent = description;
    empty.append(text);
  }
  return empty;
};
