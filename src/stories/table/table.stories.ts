import type { Meta, StoryObj } from "@storybook/html-vite";
import { createTable, type TableProps } from "./table";

const meta: Meta<TableProps> = {
  title: "Molecules/Table",
  argTypes: {},
  args: { columns: ["Name", "Role"], rows: [["Ada", "Engineer"], ["Linus", "Maintainer"]] },
  render: (args) => createTable(args),
};
export default meta;

export const Default: StoryObj<TableProps> = {};
