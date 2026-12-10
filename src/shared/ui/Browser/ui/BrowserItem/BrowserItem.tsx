import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Icon, Text, useTheme } from 'react-native-paper';
import { ActionItemType } from '../../model/types';
import { ActionItem } from '../ActionItem/ActionItem';

export const BrowserItem = (props: {
  leftIcon?: string;
  title: string;
  onRight?: ActionItemType[];
  onPress?: () => void;
}) => {
  const { leftIcon, title, onRight, onPress } = props;
  const { styles, theme } = useStyles();

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Icon
        source={leftIcon ?? 'folder'}
        size={24}
        color={theme.colors.onSecondaryContainer}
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

const useStyles = () => {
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
        color: colors.onSecondaryContainer,
        ...fonts.titleMedium,
      },
    }),
    theme,
  };
};
