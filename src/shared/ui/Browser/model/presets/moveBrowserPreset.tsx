import { StyleSheet, View } from 'react-native';
import { OpenBrowserParams } from '../openBrowser/types';
import { BrowserFolders, BrowserItem, BrowserItemConfig } from '../types';
import { Button } from 'react-native-paper';
import { BrowserNavigationState } from '../useBrowserState/useBrowserNavigationState';

type MoveBrowserPresetProps<Item> = {
  useData: () => BrowserFolders<Item>;
  canContain: (
    item: BrowserItem<Item> | 'root',
    path: string[],
    childs?: BrowserNavigationState<Item>['childs'],
  ) => boolean;
  isPicked: (item: BrowserItem<Item> & { id: string }) => boolean;
  getItemConfig?: (item: BrowserItem<Item>) => BrowserItemConfig;
  rootId: string;
};

export const moveBrowserPreset = <Item,>(
  props: MoveBrowserPresetProps<Item>,
  close: () => void,
): OpenBrowserParams<Item> => {
  const { useData, rootId, canContain, getItemConfig, isPicked } = props;

  return {
    useData: useData,
    rootId,
    getConfig: ctx => {
      if (ctx === 'error') return {};
      const { mode, navigation, search, setMode } = ctx;
      const { ctx: navigationCtx, state: navigationState } = navigation;
      const { ctx: searchCtx, state: searchState } = search;

      return {
        header: {
          leftRender: { type: 'text', text: 'Выбор папки' },
        },
        breadCrumb: {
          onFolderClick(id) {
            navigationCtx.navigateTo(id);
          },
        },
        renderItemConfig: item => {
          const itemConfig = getItemConfig?.(item) ?? {};
          return {
            itemConfig: {
              disabled:
                mode === 'navigation' &&
                !canContain(item, [...navigationCtx.currentPath, item.id]),
              primary: isPicked(item),
              onPress:
                mode === 'navigation'
                  ? () => navigationCtx.navigateTo(item.id)
                  : () => {
                      navigationCtx.navigateTo(item.parentId);
                      setMode('navigation');
                    },
              ...itemConfig,
            },
          };
        },
        bottomRender: (
          <>
            {mode === 'navigation' && (
              <BottomRender
                canContain={canContain(
                  navigationCtx.item,
                  navigationCtx.currentPath,
                  navigationState.childs,
                )}
              />
            )}
          </>
        ),
      };
    },
    onModalDismiss: close,
  };
};

const BottomRender = ({ canContain }: { canContain: boolean }) => {
  const styles = useStyles();
  return (
    <View style={styles.container}>
      <Button>Отмена</Button>
      <Button disabled={!canContain}>Переместить</Button>
    </View>
  );
};

const useStyles = () => {
  return StyleSheet.create({
    container: {
      width: '100%',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-evenly',
      marginBottom: 15,
    },
  });
};
