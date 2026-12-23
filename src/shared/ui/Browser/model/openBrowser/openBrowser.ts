import { createElement } from 'react';
import { OpenBrowserParams } from './types';
import { openBottomSheet, openModal } from '@/shared/ui/ModalHost';
import { BrowserContent } from '../../ui/BrowserContent';
import { BrowserStyles } from '../types';
import { useTheme } from 'react-native-paper';

export const openBrowser = <Item>(
  getParams: (close: () => void) => OpenBrowserParams<Item>,
) => {
  return {
    modal: () => {
      openModal(close => {
        const params = getParams(close);
        return {
          render: createElement(BrowserContent<Item>, params),
          onDismiss: params.onModalDismiss,
        };
      });
    },
    bottomSheet: () => {
      openBottomSheet(close => {
        const params = getParams(close);
        return {
          render: createElement(BrowserContent<Item>, { ...params, styles }),
          styles: useBottomSheetStyles,
          onDismiss: params.onModalDismiss,
        };
      });
    },
  };
};

const styles: BrowserStyles = {
  container: {
    width: '100%',
    height: '100%',
    maxHeight: '100%',
  },
};

const useBottomSheetStyles = () => {
  const { colors } = useTheme();

  return {
    backgroundColor: colors.onSecondary,
    height: '80%',
    paddingHorizontal: 8,
  };
};
