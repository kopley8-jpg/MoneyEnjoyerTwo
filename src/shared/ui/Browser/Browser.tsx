import { IconButton, useTheme } from 'react-native-paper';
import { BrowserProps } from './model/types';
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { BreadCrumb } from './ui/BreadCrumb/BreadCrumb';
import { BrowserItem } from './ui/BrowserItem/BrowserItem';
import React from 'react';
import { useBrowser } from './model/useBrowser';
import { FolderActions } from './ui/FolderActions/FolderActions';

export const Browser = <Item extends any>(props: BrowserProps<Item>) => {
  const { styles, theme } = useStyles();

  const { path, childs, ctx } = useBrowser(props);

  const { rootId } = props;
  const config = props.config(ctx);
  const { rootIcon, rootName } = config.breadCrumb ?? {};
  const { folderActionsBar } = config;

  if (path === 'error') return <Text>Ошибка</Text>;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <IconButton
          style={styles.iconButton}
          icon={'close'}
          size={28}
          iconColor={theme.colors.onSecondaryContainer}
        />
        <View style={styles.headerRightContainer}>
          <IconButton
            style={styles.iconButton}
            icon={'magnify'}
            size={28}
            iconColor={theme.colors.onSecondaryContainer}
          />
          <IconButton
            style={styles.iconButton}
            icon={'dots-vertical'}
            size={28}
            iconColor={theme.colors.onSecondaryContainer}
          />
        </View>
      </View>
      <BreadCrumb
        path={path}
        rootIcon={rootIcon}
        rootName={rootName}
        onFolderClick={id => {
          ctx.navigateTo(id);
        }}
      />
      {folderActionsBar ? (
        folderActionsBar.hide ? null : (
          <FolderActions
            {...folderActionsBar}
            isRoot={ctx.currentId === rootId}
          />
        )
      ) : null}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {childs.map(([key, value], index) => {
          const renderItemConfig = config.renderItemConfig?.({
            id: key,
            parentId: value.parentId,
            name: value.name,
            item: value.item,
          });
          const { customItem, itemConfig } = renderItemConfig ?? {};
          const { title, leftIcon, onPress, onRight } = itemConfig ?? {};
          return (
            <React.Fragment key={index}>
              {customItem ? (
                customItem
              ) : (
                <BrowserItem
                  leftIcon={leftIcon}
                  title={title ? title : value.name}
                  onRight={onRight}
                  onPress={() => {
                    onPress?.();
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </ScrollView>
    </View>
  );
};

const useStyles = () => {
  const theme = useTheme();
  const { colors } = theme;
  const { height } = useWindowDimensions();
  return {
    styles: StyleSheet.create({
      container: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        width: 250,
        maxHeight: (height / 100) * 60,
        paddingTop: 12,
        paddingHorizontal: 8,
        paddingBottom: 17,
        gap: 12,
        borderRadius: 15,
        backgroundColor: colors.onSecondary,
        flexShrink: 1,
        flexGrow: 0,
      },
      header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      },
      headerRightContainer: {
        flexDirection: 'row',
        gap: 12,
      },
      scrollView: {
        flexGrow: 0,
        flexShrink: 1,
      },

      scrollContent: {
        flexGrow: 0,
      },
      iconButton: {
        margin: 0,
        width: 'auto',
        height: 'auto',
      },
    }),
    theme,
  };
};
