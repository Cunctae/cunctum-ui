import type { Meta, StoryObj } from "@storybook/html-vite";
import { createBreadcrumb, type BreadcrumbProps } from "./breadcrumb";

const meta: Meta<BreadcrumbProps> = {
  title: "Molecules/Breadcrumb",
  argTypes: {},
  args: { items: [{ label: "Home", href: "#" }, { label: "Components", href: "#" }, { label: "Breadcrumb" }] },
  render: (args) => createBreadcrumb(args),
};
export default meta;

export const Default: StoryObj<BreadcrumbProps> = {};
