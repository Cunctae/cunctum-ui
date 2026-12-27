import "./kbd.css";

export interface KbdProps {
  /** One entry per key, e.g. ["⌘", "K"] */
  keys: string[];
}

export const createKbd = ({ keys }: KbdProps) => {
  const group = document.createElement("span");
  group.className = "kbd-group";
  keys.forEach((key) => {
    const kbd = document.createElement("kbd");
    kbd.className = "kbd";
    kbd.textContent = key;
    group.append(kbd);
  });
  return group;
};
