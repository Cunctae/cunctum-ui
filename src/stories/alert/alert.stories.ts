import type { Meta, StoryObj } from "@storybook/html-vite";
import { createAlert, type AlertProps } from "./alert";

const meta: Meta<AlertProps> = {
  title: "Atoms/Alert",
  argTypes: { variant: { control: "inline-radio", options: ["info", "success", "warning", "error"] } },
  args: { variant: "info", title: "Heads up", description: "Something worth knowing." },
  render: (args) => createAlert(args),
};
export default meta;

export const Default: StoryObj<AlertProps> = {};
