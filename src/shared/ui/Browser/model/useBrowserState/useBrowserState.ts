import { useState } from 'react';
import {
  BrowserNavigationContext,
  BrowserNavigationState,
  useBrowserNavigationState,
} from './useBrowserNavigationState';
import {
  BrowserSearchContext,
  BrowserSearchState,
  useBrowserSearchState,
} from './useBrowserSearchState';
import { useBrowserStateProps } from './types';

export const useBrowserState = <Item>(
  props: useBrowserStateProps<Item>,
): BrowserStateResult<Item> => {
  const [mode, setMode] = useState<'navigation' | 'search'>('navigation');

  const navigation = useBrowserNavigationState(props);
  const search = useBrowserSearchState(props);
  if (navigation === 'error') return 'error';

  return {
    mode,
    setMode,
    navigation,
    search,
  };
};

export type BrowserStateResult<Item> =
  | {
      mode: 'navigation' | 'search';
      setMode: (mode: 'navigation' | 'search') => void;
      navigation: {
        state: BrowserNavigationState<Item>;
        ctx: BrowserNavigationContext<Item>;
      };
      search: {
        state: BrowserSearchState<Item>;
        ctx: BrowserSearchContext;
      };
    }
  | 'error';

export type BrowserContext<Item> = BrowserStateResult<Item>;

export type BrowserSharedContext = {
  setMode: (state: SetBrowserState) => void;
};

type SetBrowserState =
  | { mode: 'navigation'; params?: { navigateId?: string; selectId?: string } }
  | { mode: 'search'; params?: { filter?: string } };
