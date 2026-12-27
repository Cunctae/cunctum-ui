import "./tooltip.css";

export interface TooltipProps {
  /** Text of the element that shows the tooltip. */
  label: string;
  /** Tooltip text. */
  content: string;
  position?: "top" | "bottom";
}

let uid = 0;

export const createTooltip = ({ label, content, position = "top" }: TooltipProps) => {
  const id = `tooltip-${uid++}`;
  const wrapper = document.createElement("span");
  wrapper.className = `tooltip tooltip--${position}`;

  const trigger = document.createElement("span");
  trigger.className = "tooltip__trigger";
  trigger.tabIndex = 0;
  trigger.textContent = label;
  trigger.setAttribute("aria-describedby", id);

  const tip = document.createElement("span");
  tip.className = "tooltip__tip";
  tip.role = "tooltip";
  tip.id = id;
  tip.textContent = content;

  wrapper.append(trigger, tip);
  return wrapper;
};
