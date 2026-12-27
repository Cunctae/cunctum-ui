import "./select.css";

export interface SelectProps {
  options: string[];
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
}

export const createSelect = ({ options, value, placeholder, disabled = false, onChange }: SelectProps) => {
  const wrapper = document.createElement("div");
  wrapper.className = "select";

  const select = document.createElement("select");
  select.className = "select__control";
  select.disabled = disabled;
  select.ariaLabel = placeholder || "Select";

  if (placeholder) {
    const empty = new Option(placeholder, "", true, value === undefined);
    empty.disabled = true;
    select.append(empty);
  }
  options.forEach((o) => select.append(new Option(o, o, false, o === value)));
  select.addEventListener("change", () => onChange?.(select.value));

  wrapper.append(select);
  return wrapper;
};
