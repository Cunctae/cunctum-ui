import "./pagination.css";

export interface PaginationProps {
  pages: number;
  current?: number;
  onChange?: (page: number) => void;
}

export const createPagination = ({ pages, current = 1, onChange }: PaginationProps) => {
  const nav = document.createElement("nav");
  nav.className = "pagination";
  nav.ariaLabel = "Pagination";

  const button = (label: string, page: number, opts: { disabled?: boolean; current?: boolean; aria?: string } = {}) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pagination__item";
    b.textContent = label;
    b.disabled = !!opts.disabled;
    if (opts.aria) b.ariaLabel = opts.aria;
    if (opts.current) b.setAttribute("aria-current", "page");
    b.addEventListener("click", () => {
      current = page;
      render();
      onChange?.(page);
    });
    return b;
  };

  const render = () => {
    const shown = [...new Set([1, current - 1, current, current + 1, pages])].filter((p) => p >= 1 && p <= pages).sort((a, b) => a - b);
    const items: HTMLElement[] = [button("‹", current - 1, { disabled: current === 1, aria: "Previous page" })];
    shown.forEach((p, i) => {
      if (i > 0 && p - shown[i - 1] > 1) {
        const gap = document.createElement("span");
        gap.className = "pagination__gap";
        gap.textContent = "…";
        items.push(gap);
      }
      items.push(button(String(p), p, { current: p === current }));
    });
    items.push(button("›", current + 1, { disabled: current === pages, aria: "Next page" }));
    nav.replaceChildren(...items);
  };

  render();
  return nav;
};
