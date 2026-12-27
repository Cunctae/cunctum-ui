import type { Meta, StoryObj } from "@storybook/html-vite";
import { createSkeleton, type SkeletonProps } from "./skeleton";

const meta: Meta<SkeletonProps> = {
  title: "Atoms/Skeleton",
  argTypes: { shape: { control: "inline-radio", options: ["text", "rect", "circle"] } },
  args: { shape: "text" },
  render: (args) => createSkeleton(args),
};
export default meta;

export const Default: StoryObj<SkeletonProps> = {};
