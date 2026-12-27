import "./dialog.css";
import { createButton } from "../button/button";

export interface DialogProps {
  title: string;
  description: string;
  /** Text of the button that opens the dialog. */
  triggerLabel?: string;
}

// Built on native <dialog>: focus trap, Escape and backdrop come from the browser.
export const createDialog = ({ title, description, triggerLabel = "Open dialog" }: DialogProps) => {
  const wrapper = document.createElement("div");
  wrapper.className = "dialog-wrapper";

  const dialog = document.createElement("dialog");
  dialog.className = "dialog";

  const heading = document.createElement("h2");
  heading.className = "dialog__title";
  heading.textContent = title;

  const text = document.createElement("p");
  text.className = "dialog__description";
  text.textContent = description;

  const footer = document.createElement("div");
  footer.className = "dialog__footer";
  footer.append(
    createButton({ label: "Close", style: "outlined", size: "small", onClick: () => (dialog.close(), {}) }),
  );

  dialog.append(heading, text, footer);
  // click on the backdrop closes the dialog
  dialog.addEventListener("click", (e) => e.target === dialog && dialog.close());

  const trigger = createButton({
    label: triggerLabel,
    style: "filled",
    size: "medium",
    onClick: () => (dialog.showModal(), {}),
  });

  wrapper.append(trigger, dialog);
  return wrapper;
};
