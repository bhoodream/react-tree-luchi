import { type FC } from "react";

import styles from "./Tree.module.css";
import { Icon, type IconName } from "../Icon/Icon";
import cn from "classnames";
import { useTreeStore } from "./useTreeStore";
import type { TreeItemData } from "./types";

interface TreeProps {
  data: TreeItemData[];
}

export const Tree: FC<TreeProps> = ({ data }) => {
  const { selected, expanded, select, expand } = useTreeStore();

  return (
    <ul className={styles.root}>
      {data.map((item) => (
        <Item
          key={item.id}
          data={item}
          selected={selected === item.id}
          expanded={expanded[item.id]}
          onSelect={expand}
          onExpand={select}
        />
      ))}
    </ul>
  );
};

interface ItemProps {
  data: TreeItemData;
  selected: boolean;
  expanded: boolean;
  onSelect: (id: number) => void;
  onExpand: (id: number) => void;
}

const Item: FC<ItemProps> = ({
  data,
  selected,
  expanded,
  onExpand,
  onSelect,
}) => {
  const { id, name, children } = data;

  return (
    <li className={cn(styles.item)}>
      <div
        className={cn(styles.content, selected && styles.selected)}
        onClick={() => onSelect(id)}
      >
        <Icon onClick={() => onExpand(id)} name={getIcon(data, selected)} />
        <span>{name}</span>
      </div>
      {!expanded && children && <Tree data={children} />}
    </li>
  );
};

const getIcon = (data: TreeItemData, isOpen: boolean): IconName => {
  if (data.children?.length) return isOpen ? "folder-close" : "folder-open";

  const ext = data.name.split(".").shift() as Extract<IconName, "js" | "tsx">;

  switch (ext) {
    case "js":
      return "js";
    case "tsx":
      return "tsx";
    default:
      return "folder-open";
  }
};
