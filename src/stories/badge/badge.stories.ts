import type { Meta, StoryObj } from "@storybook/html-vite";
import { createBadge, type BadgeProps } from "./badge";

const meta: Meta<BadgeProps> = {
  title: "Atoms/Badge",
  argTypes: { variant: { control: "inline-radio", options: ["neutral", "primary", "info", "success", "warning", "error"] } },
  args: { label: "New", variant: "neutral" },
  render: (args) => createBadge(args),
};
export default meta;

export const Default: StoryObj<BadgeProps> = {};
