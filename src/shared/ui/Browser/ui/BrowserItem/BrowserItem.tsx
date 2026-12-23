import { StyleSheet, TouchableOpacity, View, ViewStyle } from 'react-native';
import { Icon, Text, useTheme } from 'react-native-paper';
import { ActionItemType, BrowserItemConfig } from '../../model/types';
import { ActionItem } from '../ActionItem/ActionItem';

export const BrowserItem = (props: BrowserItemConfig) => {
  const {
    leftIcon,
    title,
    onRight,
    styles: stylesProp,
    primary,
    onPress,
    disabled,
  } = props;
  const { styles, theme } = useStyles(primary);

  return (
    <TouchableOpacity
      style={{
        ...styles.container,
        ...{ opacity: disabled ? (primary ? 1 : 0.5) : 1 },
        ...stylesProp,
      }}
      disabled={props.disabled}
      onPress={onPress}
    >
      <Icon
        source={leftIcon ?? 'unknown'}
        size={24}
        color={
          primary ? theme.colors.primary : theme.colors.onSecondaryContainer
        }
      />
      <View style={styles.contentContainer}>
        <Text style={styles.text} numberOfLines={2} ellipsizeMode={'tail'}>
          {title}
        </Text>
        {onRight &&
          onRight.map((item, index) => <ActionItem key={index} {...item} />)}
      </View>
    </TouchableOpacity>
  );
};

const useStyles = (primary?: boolean) => {
  const theme = useTheme();
  const { colors, fonts } = theme;
  return {
    styles: StyleSheet.create({
      container: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        paddingLeft: 5,
        gap: 8,
      },
      contentContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: colors.onSecondaryContainer,
      },
      text: {
        flex: 1,
        minWidth: 0,
        color: primary ? colors.primary : colors.onSecondaryContainer,
        ...fonts.titleMedium,
      },
    }),
    theme,
  };
};
