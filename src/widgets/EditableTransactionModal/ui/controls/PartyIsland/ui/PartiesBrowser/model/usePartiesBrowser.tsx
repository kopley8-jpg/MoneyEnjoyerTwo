import { usePartiesStore } from '@/entities/party';
import { PartyBrowserItem, PartiesBrowserProps, PartyActions } from './types';
import {
  BrowserContext,
  BrowserFolders,
  RenderItemConfigProps,
} from '@/shared/ui/Browser';
import { toBrowserItems } from './toBrowserItems';
import { useMemo } from 'react';

export const usePartiesBrowserConfig = (
  props: PartiesBrowserProps,
): Returns => {
  const { onDismiss, onPick } = props;
  const data = usePartiesStore(state => state.data);
  const browserItems = useMemo(() => toBrowserItems(data), [data]);

  return {
    browserItems: browserItems,
    browserConfig: {
      onCloseButtonPress: onDismiss,
      renderItemConfig: (item, ctx) => {
        const { type } = item.item;
        const { id } = item.local;
        const { selectedId } = ctx;
        return {
          onPress(ctx) {
            if (type === 'party') {
              ctx.select(id);
              return;
            }
            ctx.navigateTo(id);
          },
          action:
            type === 'party' && selectedId === id
              ? action => {
                  switch (action) {
                    case 'check':
                      {
                        onPick(id);
                        onDismiss();
                      }
                      break;
                  }
                }
              : null,
        };
      },
    },
  };
};

type Returns = {
  browserItems: BrowserFolders<PartyBrowserItem>;
  browserConfig: {
    onCloseButtonPress: () => void;
    renderItemConfig: (
      item: RenderItemConfigProps<PartyBrowserItem>,
      ctx: BrowserContext,
    ) => {
      onPress: (ctx: BrowserContext) => void;
      action: ((action: PartyActions) => void) | null;
    };
  };
};
