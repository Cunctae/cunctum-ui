import "./button-group.css";

export interface ButtonGroupProps {
  items: string[];
  /** Index of the initially selected item. */
  selected?: number;
  onChange?: (index: number) => void;
}

export const createButtonGroup = ({ items, selected = 0, onChange }: ButtonGroupProps) => {
  const group = document.createElement("div");
  group.className = "button-group";
  group.role = "group";

  const buttons = items.map((label, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button-group__item";
    button.textContent = label;
    button.addEventListener("click", () => {
      select(i);
      onChange?.(i);
    });
    return button;
  });

  const select = (index: number) =>
    buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === index)));

  group.append(...buttons);
  select(selected);
  return group;
};
