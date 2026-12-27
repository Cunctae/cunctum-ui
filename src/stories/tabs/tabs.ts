import "./tabs.css";

export interface TabItem {
  label: string;
  content: string;
}

export interface TabsProps {
  items: TabItem[];
  /** Index of the initially selected tab. */
  selected?: number;
}

let uid = 0;

export const createTabs = ({ items, selected = 0 }: TabsProps) => {
  const id = `tabs-${uid++}`;
  const tabs = document.createElement("div");
  tabs.className = "tabs";

  const list = document.createElement("div");
  list.className = "tabs__list";
  list.role = "tablist";

  const buttons: HTMLButtonElement[] = [];
  const panels: HTMLElement[] = [];

  const select = (index: number, focus = false) => {
    buttons.forEach((b, i) => {
      b.ariaSelected = String(i === index);
      b.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    if (focus) buttons[index].focus();
  };

  items.forEach(({ label, content }, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.role = "tab";
    button.id = `${id}-tab-${i}`;
    button.className = "tabs__tab";
    button.textContent = label;
    button.setAttribute("aria-controls", `${id}-panel-${i}`);
    button.addEventListener("click", () => select(i));
    button.addEventListener("keydown", (e) => {
      const last = items.length - 1;
      const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
      if (next !== undefined) {
        e.preventDefault();
        select(next, true);
      }
    });

    const panel = document.createElement("div");
    panel.className = "tabs__panel";
    panel.role = "tabpanel";
    panel.id = `${id}-panel-${i}`;
    panel.setAttribute("aria-labelledby", button.id);
    panel.textContent = content;

    buttons.push(button);
    panels.push(panel);
    list.append(button);
  });

  tabs.append(list, ...panels);
  select(selected);
  return tabs;
};
