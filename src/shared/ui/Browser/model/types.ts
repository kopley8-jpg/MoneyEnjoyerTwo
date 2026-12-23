import React from 'react';
import { ViewStyle } from 'react-native';

export type BrowserFolders<Item> = Record<string, BrowserItem<Item>>;

export type BrowserStyles = {
  container?: ViewStyle;
};

export type BrowserConfig<Item> = {
  header?: {
    leftRender: { type: 'text'; text: string } | { type: 'exit-button' };
  };
  breadCrumb?: {
    rootIcon?: string;
    rootName?: string;
    onFolderClick?: (id: string) => void;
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
  styles?: ViewStyle;
  disabled?: boolean;
  primary?: boolean;
  onRight?: ActionItemType[];
  onPress?: () => void;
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
