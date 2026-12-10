import { FolderActionsBarConfig } from '@/shared/ui/Browser';
import { PartiesFolderActionType } from './types';

export const getPartiesFolderActionsBarConfig = (
  isChain: boolean,
  onPress: (action: PartiesFolderActionType) => void,
): FolderActionsBarConfig => {
  return {
    left: [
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
      {
        type: 'button',
        icon: isChain ? 'account-multiple-check' : 'folder-check-outline',
        onPress: () => onPress('check'),
      },
    ],
    right: [
      isChain
        ? {
            type: 'button',
            icon: 'home-plus',
            onPress: () => onPress('create-party'),
          }
        : {
            type: 'menu',
            anchorIcon: 'plus',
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
