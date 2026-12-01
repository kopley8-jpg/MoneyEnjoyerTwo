export type BrowserFolders<Item> = Record<
  string,
  { parentId: string; name: string; item: Item }
>;
export type BrowserProps<Item> = {
  data: BrowserFolders<Item>;
  rootId: string;
  currentId?: string;
  config: BrowserConfig<Item>;
};

export type BrowserConfig<Item> = {
  breadCrumb: {
    rootIcon: string;
    rootName: string;
  };
  renderItemConfig?: (
    item: RenderItemConfigProps<Item>,
    ctx: BrowserContext,
  ) => RenderItemConfig;
  onCloseButtonPress?: () => void;
};

export type RenderItemConfig = {
  customItem?: React.ReactNode;
  itemConfig?: BrowserItemConfig;
};

export type RenderItemConfigProps<Item> = {
  local: { id: string; parentId: string; name: string };
  item: Item;
};

export type BrowserItemConfig = {
  leftIcon?: string;
  title?: string;
  onRight?: () => React.ReactNode | React.ReactNode;
  onPress?: (ctx: BrowserContext) => void;
};

export type BrowserContext = {
  navigateTo: (id: string) => void;
  select: (id: string | null) => void;
  selectedId: string | null;
};
