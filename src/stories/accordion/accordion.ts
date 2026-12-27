import "./accordion.css";

export interface AccordionItem {
  title: string;
  content: string;
  open?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** Allow several items open at once. Default: one at a time. */
  multiple?: boolean;
}

let uid = 0;

// Built on native <details>: keyboard and screen reader support for free.
export const createAccordion = ({ items, multiple = false }: AccordionProps) => {
  const accordion = document.createElement("div");
  accordion.className = "accordion";
  const group = `accordion-${uid++}`;

  items.forEach(({ title, content, open }) => {
    const details = document.createElement("details");
    details.className = "accordion__item";
    details.open = !!open;
    if (!multiple) details.setAttribute("name", group); // exclusive group

    const summary = document.createElement("summary");
    summary.className = "accordion__title";
    summary.textContent = title;

    const body = document.createElement("div");
    body.className = "accordion__content";
    body.textContent = content;

    details.append(summary, body);
    accordion.append(details);
  });
  return accordion;
};
