import { StyleSheet, View } from 'react-native';
import { TextInputModalProps } from '../model/types';
import { Button, Modal, Text, TextInput, useTheme } from 'react-native-paper';
import { useEffect, useState } from 'react';

export const TextInputModal = (props: TextInputModalProps) => {
  const { visible, onDismiss, title, value: valueP, onConfirm, error } = props;
  const { styles, colors } = useStyles();
  const [value, setValue] = useState(valueP ?? '');
  useEffect(() => {
    if (visible) setValue(valueP ?? '');
  }, [visible, valueP]);
  return (
    <Modal
      visible={visible}
      onDismiss={onDismiss}
      style={styles.backdrop}
      contentContainerStyle={styles.modal}
    >
      <Text style={styles.headerText}>{title}</Text>
      <TextInput
        mode="flat"
        value={value}
        placeholder={valueP}
        style={styles.input}
        dense
        onChangeText={text => setValue(text)}
      />
      {error && <Text>{error.msg}</Text>}
      <View style={styles.buttonsContainer}>
        <Button mode="text" onPress={onDismiss} textColor={colors.onSurface}>
          Отмена
        </Button>
        <View style={styles.divider} />
        <Button
          disabled={value === valueP || value === error?.value}
          mode="text"
          onPress={() => onConfirm(value)}
          textColor={colors.onSurface}
        >
          Готово
        </Button>
      </View>
    </Modal>
  );
};

const useStyles = () => {
  const { colors, fonts } = useTheme();
  return {
    styles: StyleSheet.create({
      backdrop: {},
      modal: {
        width: 280,
        alignItems: 'stretch',
        alignSelf: 'center',
        padding: 10,
        paddingHorizontal: 16,
        gap: 10,
        borderRadius: 12,
        backgroundColor: colors.surface,
      },
      divider: {
        width: 0.8,
        height: 17,
        backgroundColor: colors.onSecondaryContainer,
      },
      headerText: {
        ...fonts.titleMedium,
        color: colors.onSurface,
      },
      confirmButton: {
        color: colors.primary,
      },
      errorText: {
        ...fonts.titleMedium,
        color: colors.error,
      },
      input: {
        backgroundColor: 'transparent',
      },
      buttonsContainer: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
      },
    }),
    colors,
  };
};
