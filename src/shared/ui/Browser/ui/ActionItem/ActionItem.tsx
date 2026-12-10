import { useState } from 'react';
import { ActionItemType } from '../../model/types';
import { IconButton, Menu, useTheme } from 'react-native-paper';
import { StyleSheet } from 'react-native';

export const ActionItem = (item: ActionItemType) =>
  item.type === 'button' ? (
    <ActionItemButton {...item} />
  ) : (
    <ActionItemMenu {...item} />
  );

const ActionItemButton = (
  item: Extract<ActionItemType, { type: 'button' }>,
) => {
  const { styles, colors } = useStyles();
  return (
    <IconButton
      icon={item.icon}
      size={24}
      disabled={item.disabled}
      iconColor={colors.onSecondaryContainer}
      style={styles.iconButton}
      onPress={item.onPress}
    />
  );
};

const ActionItemMenu = (item: Extract<ActionItemType, { type: 'menu' }>) => {
  const [visible, setVisible] = useState(false);
  const { anchorIcon, items } = item;
  return (
    <Menu
      anchor={
        <ActionItemButton
          disabled={item.disabled}
          type="button"
          icon={anchorIcon}
          onPress={() => setVisible(true)}
        />
      }
      visible={visible}
      onDismiss={() => setVisible(false)}
    >
      {items.map((menuItem, index) => (
        <Menu.Item
          key={index}
          {...menuItem}
          onPress={() => {
            setVisible(false);
            menuItem.onPress?.();
          }}
        />
      ))}
    </Menu>
  );
};

const useStyles = () => {
  const { colors } = useTheme();
  return {
    styles: StyleSheet.create({
      iconButton: {
        width: 'auto',
        height: 'auto',
        margin: 0,
      },
    }),
    colors,
  };
};
