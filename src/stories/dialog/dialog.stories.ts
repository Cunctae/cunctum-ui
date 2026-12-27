import type { Meta, StoryObj } from "@storybook/html-vite";
import { createDialog, type DialogProps } from "./dialog";

const meta: Meta<DialogProps> = {
  title: "Molecules/Dialog",
  argTypes: {},
  args: { title: "Are you sure?", description: "This action cannot be undone.", triggerLabel: "Open dialog" },
  render: (args) => createDialog(args),
};
export default meta;

export const Default: StoryObj<DialogProps> = {};
