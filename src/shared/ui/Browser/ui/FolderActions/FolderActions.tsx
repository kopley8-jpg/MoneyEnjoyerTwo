import { StyleSheet, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { ActionItemType } from '../../model/types';
import { ActionItem } from '../ActionItem/ActionItem';
type FolderActionsProps = {
  left: ActionItemType[];
  right: ActionItemType[];
  isRoot: boolean;
};

export const FolderActions = ({ left, right, isRoot }: FolderActionsProps) => {
  const { styles } = useStyles();
  return (
    <View style={styles.container}>
      <View style={styles.leftButtonsContainer}>
        {left.map((item, index) => (
          <ActionItem key={index} {...item} disabled={isRoot} />
        ))}
      </View>
      <View style={styles.rightContainer}>
        <View style={styles.divider} />
        {right.map((item, index) => (
          <ActionItem key={index} {...item} />
        ))}
      </View>
    </View>
  );
};

const useStyles = () => {
  const { colors } = useTheme();
  return {
    styles: StyleSheet.create({
      container: {
        display: 'flex',
        flexDirection: 'row',
        alignSelf: 'flex-start',
        paddingVertical: 3,
        borderRadius: 9,
        backgroundColor: colors.secondaryContainer,
      },
      leftButtonsContainer: {
        flexDirection: 'row',
        paddingHorizontal: 10,
        gap: 10,
      },
      rightContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: 8,
        gap: 8,
      },
      divider: {
        width: 0.6,
        height: 20,
        backgroundColor: colors.onSecondaryContainer,
        opacity: 0.46,
      },
      iconButton: {
        width: 'auto',
        height: 'auto',
        margin: 0,
      },
    }),
    colors,
  };
};
