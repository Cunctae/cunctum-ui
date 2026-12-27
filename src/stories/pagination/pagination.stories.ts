import type { Meta, StoryObj } from "@storybook/html-vite";
import { createPagination, type PaginationProps } from "./pagination";

const meta: Meta<PaginationProps> = {
  title: "Molecules/Pagination",
  argTypes: { onChange: { action: "changed" } },
  args: { pages: 10, current: 3 },
  render: (args) => createPagination(args),
};
export default meta;

export const Default: StoryObj<PaginationProps> = {};
