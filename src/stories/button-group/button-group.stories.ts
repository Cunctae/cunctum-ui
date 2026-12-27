import type { Meta, StoryObj } from "@storybook/html-vite";
import { createButtonGroup, type ButtonGroupProps } from "./button-group";

const meta: Meta<ButtonGroupProps> = {
  title: "Molecules/Button Group",
  argTypes: { onChange: { action: "changed" } },
  args: { items: ["Day", "Week", "Month"], selected: 0 },
  render: (args) => createButtonGroup(args),
};
export default meta;

export const Default: StoryObj<ButtonGroupProps> = {};
