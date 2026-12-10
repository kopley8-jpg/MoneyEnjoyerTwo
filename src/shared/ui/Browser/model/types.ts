import React from 'react';

export type BrowserFolders<Item> = Record<string, BrowserItem<Item>>;
export type BrowserProps<Item> = {
  data: BrowserFolders<Item>;
  rootId: string;
  currentId?: string;
  config: BrowserConfig<Item>;
};

export type BrowserConfig<Item> = (ctx: BrowserContext) => {
  breadCrumb?: {
    rootIcon?: string;
    rootName?: string;
  };
  folderActionsBar?: FolderActionsBarConfig;
  renderItemConfig?: RenderItemConfig<Item>;
  onCloseButtonPress?: () => void;
};

export type RenderItemConfig<Item> = (
  item: BrowserItem<Item> & { id: string },
) => {
  customItem?: React.ReactNode;
  itemConfig?: BrowserItemConfig;
};

export type BrowserItem<Item> = {
  parentId: string;
  name: string;
  item: Item;
};

export type BrowserItemConfig = {
  leftIcon?: string;
  title?: string;
  onRight?: ActionItemType[];
  onPress?: () => void;
};

export type BrowserContext = {
  navigateTo: (id: string) => void;
  select: (id: string | null) => void;
  selectedId: string | null;
  currentId: string;
};

export type FolderActionsBarConfig = {
  hide?: boolean;
  left: ActionItemType[];
  right: ActionItemType[];
};

export type ActionItemType =
  | {
      type: 'button';
      icon: string;
      disabled?: boolean;
      onPress?: () => void;
    }
  | {
      type: 'menu';
      anchorIcon: string;
      disabled?: boolean;
      items: { leadingIcon: string; title: string; onPress?: () => void }[];
    };
