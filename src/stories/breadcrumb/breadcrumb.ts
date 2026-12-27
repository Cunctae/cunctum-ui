import "./breadcrumb.css";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const createBreadcrumb = ({ items }: BreadcrumbProps) => {
  const nav = document.createElement("nav");
  nav.className = "breadcrumb";
  nav.ariaLabel = "Breadcrumb";

  const list = document.createElement("ol");
  list.className = "breadcrumb__list";

  items.forEach(({ label, href }, i) => {
    const item = document.createElement("li");
    item.className = "breadcrumb__item";

    if (i === items.length - 1 || !href) {
      const current = document.createElement("span");
      current.textContent = label;
      if (i === items.length - 1) current.setAttribute("aria-current", "page");
      item.append(current);
    } else {
      const link = document.createElement("a");
      link.href = href;
      link.textContent = label;
      item.append(link);
    }
    list.append(item);
  });

  nav.append(list);
  return nav;
};
