import type { Meta, StoryObj } from "@storybook/html-vite";
import { createTextarea, type TextareaProps } from "./textarea";

const meta: Meta<TextareaProps> = {
  title: "Atoms/Textarea",
  argTypes: {},
  args: { placeholder: "Write a message…", rows: 4 },
  render: (args) => createTextarea(args),
};
export default meta;

export const Default: StoryObj<TextareaProps> = {};
