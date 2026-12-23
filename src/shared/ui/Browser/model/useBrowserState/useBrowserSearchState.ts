import { useMemo, useState } from 'react';
import { transformCollection } from '@/shared/lib/recordTransform';
import { BrowserItem } from '../types';
import { useBrowserStateProps } from './types';

export const useBrowserSearchState = <Item>({
  data,
  rootId,
}: useBrowserStateProps<Item>): useBrowserSearchStateResult<Item> => {
  const [filter, setFilter] = useState<null | string>(null);
  const childs = useMemo(
    () =>
      transformCollection(data).filter(([, { name }]) =>
        filter
          ? name.toLowerCase().includes(filter.trim().toLowerCase())
          : false,
      ).entries,
    [data, filter],
  );

  return {
    state: {
      childs,
    },
    ctx: {
      setFilter,
    },
  };
};

export type useBrowserSearchStateResult<Item> = {
  state: BrowserSearchState<Item>;
  ctx: BrowserSearchContext;
};

export type BrowserSearchState<Item> = {
  childs: [string, BrowserItem<Item>][];
};

export type BrowserSearchContext = {
  setFilter: (filter: string) => void;
};
