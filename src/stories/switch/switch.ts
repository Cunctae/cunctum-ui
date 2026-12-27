import "./switch.css";

export interface SwitchProps {
  label: string;
  checked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
}

export const createSwitch = ({ label, checked = false, disabled = false, onChange }: SwitchProps) => {
  const wrapper = document.createElement("label");
  wrapper.className = "switch";

  const input = document.createElement("input");
  input.type = "checkbox";
  input.role = "switch";
  input.className = "switch__input";
  input.checked = checked;
  input.disabled = disabled;
  input.addEventListener("change", () => onChange?.(input.checked));

  const text = document.createElement("span");
  text.textContent = label;

  wrapper.append(input, text);
  return wrapper;
};
