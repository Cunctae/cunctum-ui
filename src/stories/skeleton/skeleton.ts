import "./skeleton.css";

export interface SkeletonProps {
  shape?: "text" | "rect" | "circle";
  /** Any CSS length. Defaults depend on the shape. */
  width?: string;
  height?: string;
}

export const createSkeleton = ({ shape = "text", width, height }: SkeletonProps) => {
  const skeleton = document.createElement("div");
  skeleton.className = `skeleton skeleton--${shape}`;
  skeleton.ariaHidden = "true";
  if (width) skeleton.style.width = width;
  if (height) skeleton.style.height = height;
  return skeleton;
};
