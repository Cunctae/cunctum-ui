import "./table.css";

export interface TableProps {
  columns: string[];
  rows: string[][];
}

export const createTable = ({ columns, rows }: TableProps) => {
  const wrapper = document.createElement("div");
  wrapper.className = "table-wrapper";

  const table = document.createElement("table");
  table.className = "table";

  const head = table.createTHead().insertRow();
  columns.forEach((c) => {
    const th = document.createElement("th");
    th.scope = "col";
    th.textContent = c;
    head.append(th);
  });

  const body = table.createTBody();
  rows.forEach((r) => {
    const tr = body.insertRow();
    r.forEach((cell) => (tr.insertCell().textContent = cell));
  });

  wrapper.append(table);
  return wrapper;
};
