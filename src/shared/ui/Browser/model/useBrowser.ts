import { useEffect, useMemo, useState } from 'react';
import { BrowserContext, BrowserProps } from './types';
import { buildTreePath } from '@/shared/tree';
import { transformCollection } from '@/shared/lib/recordTransform';
import { BackHandler } from 'react-native';

export const useBrowser = <Item>(props: BrowserProps<Item>): Returns<Item> => {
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

  return {
    path,
    childs,
    ctx: {
      navigateTo(id) {
        select(null);
        setCurrentId(id);
      },
      select: setSelectedId,
      selectedId,
    },
  };
};

type Returns<Item> = {
  path:
    | {
        id: string;
        name: string;
      }[]
    | 'error';
  childs: [
    string,
    {
      parentId: string;
      name: string;
      item: Item;
    },
  ][];
  ctx: BrowserContext;
};
