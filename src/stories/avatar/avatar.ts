import "./avatar.css";
import { createIcon } from "../icon/icon";
import type { IconName } from "../icon/icon.paths";

export interface AvatarProps {
  size?: "small" | "medium" | "large";
  /** "image" is kept as an alias of "icon". */
  iconType?: "icon" | "emoji" | "image";
  /** Icon from the icon set, used when `iconType` is "icon". */
  icon?: IconName;
}

const ICON_PX = { small: "16", medium: "32", large: "48" } as const;

export const createAvatar = ({ size = "large", iconType = "icon", icon = "person" }: AvatarProps) => {
  const avatar = document.createElement("div");
  avatar.className = ["avatar", `avatar--${size}`].join(" ");

  let content: HTMLElement | SVGElement;
  if (iconType === "emoji") {
    content = document.createElement("p");
    content.textContent = "🥸";
    content.className = ["avatar__icon", `avatar__icon--emoji--${size}`].join(" ");
  } else {
    content = createIcon({ name: icon, width: ICON_PX[size], height: ICON_PX[size] });
    content.setAttribute("class", "avatar__icon avatar__icon--icon");
    content.setAttribute("aria-hidden", "true");
  }

  avatar.appendChild(content);
  return avatar;
};
