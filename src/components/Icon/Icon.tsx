import { type FC } from "react";
import cn from "classnames";
import styles from "./Icon.module.css";
import { FolderClose } from "./icons/FolderClose";
import { FolderOpen } from "./icons/FolderOpen";
import { JS } from "./icons/JS";
import { TSX } from "./icons/TSX";
import { File } from "./icons/File";

interface IconProps {
  name: IconName;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLSpanElement>) => void;
}

export const Icon: FC<IconProps> = ({ name, className, onClick }) => {
  const Comp = ICONS[name];

  return Comp ? (
    <span className={cn(styles.icon, className)} onClick={onClick}>
      <Comp />
    </span>
  ) : null;
};

const ICONS = {
  file: File,
  "folder-close": FolderClose,
  "folder-open": FolderOpen,
  js: JS,
  tsx: TSX,
} as const;

export type IconName = keyof typeof ICONS;
