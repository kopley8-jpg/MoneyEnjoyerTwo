import {
  PartyBrowserItem,
  PartyRef,
  toBrowserItems,
  usePartiesStore,
} from '@/entities/party';
import { PartiesBrowserProps, PartiesFolderActionType } from './types';
import { ActionItemType, OpenBrowserParams } from '@/shared/ui/Browser';
import { partyTypeToIcon } from './constants';
import { getPartiesFolderActionsBarConfig } from './getPartiesFolderActionsBarConfig';
import { partiesFeatures } from '../../partiesFeatures';
import { ROOT_ID } from '@/shared/tree';
import { movePartyWithModal } from '../../move-party/model/movePartyWithModal';

export const getBrowserConfig = (
  props: PartiesBrowserProps,
): OpenBrowserParams<PartyBrowserItem> => {
  const { onDismiss, onPick } = props;
  const handleAction = (
    action: PartiesFolderActionType,
    partyRef: PartyRef,
  ) => {
    const { createPartyWithModal, party: partyFeatures } = partiesFeatures();

    switch (action) {
      case 'rename': {
        partyFeatures(partyRef).renameWithModal();
        break;
      }
      case 'move':
        console.log('pickPartyHandler' + partyRef);
        movePartyWithModal([partyRef]);
        break;
      case 'delete':
        break;
      case 'check':
        onPick(partyRef);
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
    useData: () => toBrowserItems(usePartiesStore(state => state.data)),
    rootId: 'folders:root',
    getConfig: ctx => {
      if (ctx === 'error') return {};
      const { mode, navigation, search, setMode } = ctx;
      const { ctx: navigationCtx } = navigation;
      const { ctx: searchCtx, state: searchState } = search;

      return {
        breadCrumb: {
          rootIcon: 'account',
          rootName: 'Стороны',
          onFolderClick(id) {
            navigationCtx.navigateTo(id);
          },
        },
        onCloseButtonPress: onDismiss,
        renderItemConfig: item => {
          const party = item.item;
          const { type } = party;
          const isPartyChain =
            party.type === 'party' && party.parentType === 'chain';
          const { selectedId } = navigationCtx;
          const rightVisible = item.id === selectedId && type === 'party';
          return {
            itemConfig: {
              leftIcon:
                partyTypeToIcon[isPartyChain ? 'partyChain' : party.type],
              title: item.name,
              onRight: getPartyItemActions(rightVisible, action =>
                handleAction(action, party),
              ),
              onPress() {
                if (type === 'party') {
                  navigationCtx.select(item.id);
                  return;
                }
                navigationCtx.navigateTo(item.id);
              },
            },
          };
        },
        folderActionsBar: getPartiesFolderActionsBarConfig(
          navigationCtx.item,
          action => {
            handleAction(
              action,
              navigationCtx.item === 'root'
                ? { type: 'folder', id: ROOT_ID }
                : navigationCtx.item.item,
            );
          },
        ),
      };
    },
    onModalDismiss: onDismiss,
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
