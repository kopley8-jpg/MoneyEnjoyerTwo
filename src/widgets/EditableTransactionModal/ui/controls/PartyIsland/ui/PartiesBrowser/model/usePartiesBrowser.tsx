import {
  PartyBrowserItem,
  PartyRef,
  toBrowserItems,
  usePartiesStore,
} from '@/entities/party';
import { PartiesBrowserProps, PartiesFolderActionType } from './types';
import {
  ActionItemType,
  BrowserConfig,
  BrowserFolders,
} from '@/shared/ui/Browser';
import { useMemo } from 'react';
import { partyTypeToIcon } from './constants';
import { getPartiesFolderActionsBarConfig } from './getPartiesFolderActionsBarConfig';
import { partiesFeatures } from '@/features/parties';

export const usePartiesBrowserConfig = (
  props: PartiesBrowserProps,
): Returns => {
  const { onDismiss, onPick } = props;
  const data = usePartiesStore(state => state.data);
  const browserItems = useMemo(() => toBrowserItems(data), [data]);
  const handleAction = (action: PartiesFolderActionType, id: string) => {
    const item = browserItems[id]?.item;
    const partyRef: PartyRef | null =
      id === 'folder:root'
        ? { type: 'folder', id: 'root' }
        : item
        ? { type: item.type, id: item.id }
        : null;
    if (!partyRef) return;
    const { createPartyWithModal, party: partyFeatures } = partiesFeatures();

    switch (action) {
      case 'rename': {
        partyFeatures(partyRef).renameWithModal();
        break;
      }
      case 'move':
        break;
      case 'delete':
        break;
      case 'check':
        onPick(id);
        break;
      case 'create-folder': {
        if (partyRef.type === 'party' || partyRef.type === 'chain') return;
        createPartyWithModal({ type: 'folder', parent: partyRef.id });
        break;
      }
      case 'create-chain': {
        if (partyRef.type === 'party') return;
        createPartyWithModal({ type: 'chain', parent: partyRef.id });
        break;
      }
      case 'create-party': {
        if (partyRef.type === 'party') return;
        createPartyWithModal({ type: 'party', parent: partyRef });
        break;
      }
    }
  };

  return {
    browserItems: browserItems,
    browserConfig: ctx => ({
      breadCrumb: {
        rootIcon: 'account',
        rootName: 'Стороны',
      },
      onCloseButtonPress: onDismiss,
      renderItemConfig: item => {
        const { type } = item.item;
        const { id } = item;
        const { selectedId } = ctx;
        return {
          itemConfig: {
            leftIcon: partyTypeToIcon[type],
            title: item.name,
            onRight: getPartyItemActions(
              id === selectedId && type === 'party',
              action => handleAction(action, id),
            ),
            onPress() {
              if (type === 'party') {
                ctx.select(id);
                return;
              }
              ctx.navigateTo(id);
            },
          },
        };
      },
      folderActionsBar: getPartiesFolderActionsBarConfig(
        browserItems[ctx.currentId]?.item.type === 'chain',
        action => handleAction(action, ctx.currentId),
      ),
    }),
  };
};

const getPartyItemActions = (
  visible: boolean,
  onPress: (action: PartiesFolderActionType) => void,
): ActionItemType[] =>
  visible
    ? [
        { type: 'button', icon: 'check', onPress: () => onPress('check') },
        {
          type: 'menu',
          anchorIcon: 'dots-vertical',
          items: [
            {
              leadingIcon: 'pencil',
              title: 'Переименовать',
              onPress: () => onPress('rename'),
            },
            {
              leadingIcon: 'folder-move',
              title: 'Переместить',
              onPress: () => onPress('move'),
            },
            {
              leadingIcon: 'delete',
              title: 'Удалить',
              onPress: () => onPress('delete'),
            },
          ],
        },
      ]
    : [];

type Returns = {
  browserItems: BrowserFolders<PartyBrowserItem>;
  browserConfig: BrowserConfig<PartyBrowserItem>;
};
