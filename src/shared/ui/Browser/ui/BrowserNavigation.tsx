import { IconButton, Text, useTheme } from 'react-native-paper';
import {
  BrowserConfig,
  BrowserItem as BrowserItemType,
  BrowserStyles,
} from '../model/types';
import {
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { BreadCrumb } from './BreadCrumb/BreadCrumb';
import React, { Fragment } from 'react';
import { FolderActions } from './FolderActions/FolderActions';
import { BrowserItem } from './BrowserItem/BrowserItem';
import { BrowserNavigationState } from '../model/useBrowserState/useBrowserNavigationState';

type props<Item> = {
  state: BrowserNavigationState<Item>;
  config?: BrowserConfig<Item>;
  styles?: BrowserStyles;
};

export const BrowserNavigation = <Item extends any>({
  state,
  config,
  styles: propsStyles,
}: props<Item>) => {
  const { styles, theme } = useStyles();

  const { childs, path } = state;
  const { breadCrumb, folderActionsBar, header } = config ?? {};

  return (
    <View style={{ ...styles.container, ...propsStyles?.container }}>
      <View style={styles.header}>
        {header && header.leftRender.type === 'text' ? (
          <Text style={styles.headerText}>{header.leftRender.text}</Text>
        ) : (
          <IconButton
            style={styles.iconButton}
            icon={'close'}
            size={28}
            iconColor={theme.colors.onSecondaryContainer}
          />
        )}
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
      <BreadCrumb path={path} {...breadCrumb} />
      {folderActionsBar ? (
        folderActionsBar.hide ? null : (
          <FolderActions {...folderActionsBar} />
        )
      ) : null}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {childs.map(([key, value], index) => {
          const renderItemConfig =
            config?.renderItemConfig?.({
              id: key,
              ...value,
            }) ?? {};
          const { customItem, itemConfig } = renderItemConfig;
          const { title, leftIcon, onPress, onRight, disabled, primary } =
            itemConfig ?? {};
          return (
            <Fragment key={index}>
              {customItem ? (
                customItem
              ) : (
                <BrowserItem
                  leftIcon={leftIcon}
                  styles={itemConfig?.styles}
                  title={title ? title : value.name}
                  primary={primary}
                  disabled={disabled}
                  onRight={onRight}
                  onPress={() => {
                    onPress?.();
                  }}
                />
              )}
            </Fragment>
          );
        })}
      </ScrollView>
    </View>
  );
};

const useStyles = () => {
  const theme = useTheme();
  const { colors, fonts } = theme;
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
        paddingHorizontal: 10,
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
      headerText: {
        ...fonts.titleLarge,
        color: colors.primary,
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
