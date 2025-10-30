export interface TreeItemData {
  id: number;
  name: string;
  children?: TreeItemData[];
}

export type TreeItemSelected = number | null;

export type TreeExpanded = Record<number, boolean>;
