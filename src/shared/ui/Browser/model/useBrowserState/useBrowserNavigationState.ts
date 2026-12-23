import { useMemo, useState } from 'react';
import { transformCollection } from '@/shared/lib/recordTransform';
import { buildTreePath } from '@/shared/tree';
import { BrowserItem } from '../types';
import { useBrowserStateProps } from './types';

export const useBrowserNavigationState = <Item>(
  props: useBrowserStateProps<Item>,
): useBrowserNavigationStateResult<Item> => {
  const { rootId, data, currentId: currentIdprop } = props;

  const [currentId, setCurrentId] = useState(currentIdprop ?? rootId);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const childs = useMemo(
    () =>
      transformCollection(data).filter(
        ([, { parentId }]) => parentId === currentId,
      ).entries,
    [data, currentId],
  );

  const path = useMemo(() => {
    const res = buildTreePath(data, rootId, currentId);
    return res.res === 'ok'
      ? res.path.map(id => ({ id, name: data[id]?.name ?? '' }))
      : 'error';
  }, [data, rootId, currentId]);

  const select = setSelectedId;
  const itemRes = data[currentId];
  if ((currentId !== rootId && !itemRes) || path === 'error') return 'error';
  const item =
    currentId === rootId ? 'root' : { ...data[currentId]!, id: currentId };
  return {
    state: {
      childs,
      path,
    },
    ctx: {
      navigateTo(id) {
        select(null);
        setCurrentId(id);
      },
      select: setSelectedId,
      selectedId,
      currentPath: path.map(node => node.id),
      item,
    },
  };
};

export type useBrowserNavigationStateResult<Item> =
  | {
      state: BrowserNavigationState<Item>;
      ctx: BrowserNavigationContext<Item>;
    }
  | 'error';

export type BrowserNavigationState<Item> = {
  childs: [string, BrowserItem<Item>][];
  path: { id: string; name: string }[];
};

export type BrowserNavigationContext<Item> = {
  navigateTo: (id: string) => void;
  select: (id: string | null) => void;
  selectedId: string | null;
  item:
    | 'root'
    | (BrowserItem<Item> & {
        id: string;
      });
  currentPath: string[];
};
