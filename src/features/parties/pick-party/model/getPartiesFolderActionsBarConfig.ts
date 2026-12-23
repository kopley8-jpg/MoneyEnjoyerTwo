import { BrowserItem, FolderActionsBarConfig } from '@/shared/ui/Browser';
import { PartiesFolderActionType } from './types';
import { PartyBrowserItem } from '@/entities/party';

export const getPartiesFolderActionsBarConfig = (
  item:
    | 'root'
    | (BrowserItem<PartyBrowserItem> & {
        id: string;
      })
    | undefined,
  onPress: (action: PartiesFolderActionType) => void,
): FolderActionsBarConfig => {
  const isChain = item && item !== 'root' && item.item.type === 'chain';
  return {
    left: [
      {
        type: 'menu',
        anchorIcon: 'dots-vertical',
        disabled: item === 'root' || !item,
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
      {
        type: 'button',
        disabled: item === 'root' || !item,
        icon: isChain ? 'account-multiple-check' : 'folder-check-outline',
        onPress: () => onPress('check'),
      },
    ],
    right: [
      isChain
        ? {
            type: 'button',
            icon: 'home-plus',
            disabled: !item,
            onPress: () => onPress('create-party'),
          }
        : {
            type: 'menu',
            anchorIcon: 'plus',
            disabled: !item,
            items: [
              {
                leadingIcon: 'folder',
                title: 'Папку',
                onPress: () => onPress('create-folder'),
              },
              {
                leadingIcon: 'account-multiple',
                title: 'Сеть',
                onPress: () => onPress('create-chain'),
              },
              {
                leadingIcon: 'account',
                title: 'Сторону',
                onPress: () => onPress('create-party'),
              },
            ],
          },
    ],
  };
};
