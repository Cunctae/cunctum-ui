import "./textarea.css";

export interface TextareaProps {
  placeholder?: string;
  rows?: number;
  value?: string;
  disabled?: boolean;
}

export const createTextarea = ({ placeholder = "", rows = 4, value = "", disabled = false }: TextareaProps) => {
  const textarea = document.createElement("textarea");
  textarea.className = "textarea";
  textarea.placeholder = placeholder;
  textarea.rows = rows;
  textarea.value = value;
  textarea.disabled = disabled;
  textarea.ariaLabel = placeholder || "Text area";
  return textarea;
};
