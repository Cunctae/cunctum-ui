import type { Meta, StoryObj } from "@storybook/html-vite";
import { createTooltip, type TooltipProps } from "./tooltip";

const meta: Meta<TooltipProps> = {
  title: "Atoms/Tooltip",
  argTypes: { position: { control: "inline-radio", options: ["top", "bottom"] } },
  args: { label: "Hover me", content: "Hello from a tooltip", position: "top" },
  render: (args) => createTooltip(args),
};
export default meta;

export const Default: StoryObj<TooltipProps> = {};
