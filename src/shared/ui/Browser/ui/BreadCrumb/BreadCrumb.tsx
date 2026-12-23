import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Icon, IconButton, useTheme } from 'react-native-paper';

export const BreadCrumb = ({
  path,
  rootIcon: rootIconP,
  rootName: rootNameP,
  onFolderClick,
}: {
  path: { id: string; name: string }[];
  rootIcon?: string;
  rootName?: string;
  onFolderClick?: (id: string) => void;
}) => {
  const islenghtNull = path.length === 1;
  const { styles, theme } = useStyles(islenghtNull);
  const rootIcon = rootIconP ?? 'home';
  const rootName = rootNameP ?? 'Корень';
  return (
    <View style={styles.container}>
      <IconButton
        style={styles.iconButton}
        icon={rootIcon}
        size={24}
        iconColor={theme.colors.onSecondaryContainer}
        onPress={() => onFolderClick?.(path[0]!.id)}
      />
      {islenghtNull ? (
        <>
          <Text style={styles.text}>{rootName}</Text>
          <IconButton
            style={{ ...styles.iconButton, opacity: 0 }}
            icon={rootIcon}
            size={24}
            iconColor={theme.colors.onSecondaryContainer}
          />
        </>
      ) : (
        <ScrollView horizontal contentContainerStyle={styles.textContainer}>
          {path
            .filter((_, index) => index !== 0)
            .map((item, index) => (
              <React.Fragment key={index}>
                <Icon
                  source={'chevron-right'}
                  size={15}
                  color={theme.colors.onSecondaryContainer}
                />
                <TouchableOpacity
                  style={styles.touchableOpacity}
                  onPress={() => onFolderClick?.(item.id)}
                >
                  <Text
                    style={{
                      ...styles.text,
                      ...(index + 1 !== path.length - 1
                        ? { color: theme.colors.onSecondaryContainer }
                        : undefined),
                    }}
                  >
                    {item.name}
                  </Text>
                </TouchableOpacity>
              </React.Fragment>
            ))}
        </ScrollView>
      )}
    </View>
  );
};

const useStyles = (isLenghtNull: boolean) => {
  const theme = useTheme();
  const { colors, fonts } = theme;

  return {
    styles: StyleSheet.create({
      container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 16,
        backgroundColor: colors.secondaryContainer,
        flexShrink: 0,
        justifyContent: 'space-between',
        paddingHorizontal: 7,
        paddingLeft: 4,
      },
      touchableOpacity: {
        marginVertical: isLenghtNull ? 5 : 5,
      },
      text: {
        ...(isLenghtNull ? { marginVertical: 2 } : undefined),
        ...fonts.titleMedium,
        color: colors.primary,
      },
      textContainer: {
        flexDirection: 'row',
        alignItems: 'center',
      },
      iconButton: {
        margin: 0,
        width: 30,
        height: 30,
      },
    }),
    theme,
  };
};
