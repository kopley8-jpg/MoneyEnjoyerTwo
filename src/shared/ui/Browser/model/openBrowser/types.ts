import { ReactNode } from 'react';
import { BrowserConfig, BrowserFolders, BrowserStyles } from '../types';
import { BrowserContext } from '../useBrowserState/useBrowserState';

export type OpenBrowserParams<Item> = {
  useData: () => BrowserFolders<Item>;
  rootId: string;
  currentId?: string;
  getConfig: (ctx: BrowserContext<Item>) => BrowserConfig<Item> & {
    bottomRender?: ReactNode;
  };
  styles?: BrowserStyles;
  onModalDismiss: () => void;
};
