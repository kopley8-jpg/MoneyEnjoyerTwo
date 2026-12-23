import { BrowserFolders } from '../types';

export type useBrowserStateProps<Item> = {
  data: BrowserFolders<Item>;
  rootId: string;
  currentId?: string;
};
