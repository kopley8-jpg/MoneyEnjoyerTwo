import { useState } from 'react';
import { View } from 'react-native';
import { IconButton, Menu } from 'react-native-paper';
import { PartyActions } from '../model/types';

export const PartyRight = ({
  onPress,
}: {
  onPress: (action: PartyActions) => void;
}) => {
  return (
    <View style={{ flexDirection: 'row' }}>
      <PartyMenu onPress={onPress} />
      <IconButton
        icon="check"
        onPress={() => onPress('check')}
        size={20}
        style={{ margin: 0, width: 29, height: 29 }}
      />
    </View>
  );
};

const PartyMenu = ({
  onPress,
}: {
  onPress: (action: PartyActions) => void;
}) => {
  const [visible, setVisible] = useState(false);

  const handleItemPress = (item: PartyActions) => {
    setVisible(false);
    onPress(item);
  };

  return (
    <Menu
      visible={visible}
      onDismiss={() => setVisible(false)}
      anchor={
        <IconButton
          icon="dots-vertical"
          onPress={() => setVisible(true)}
          size={20}
          style={{ margin: 0, width: 29, height: 29 }}
        />
      }
    >
      <Menu.Item
        leadingIcon={'pencil'}
        title={'Переименовать'}
        onPress={() => handleItemPress('rename')}
      />
      <Menu.Item
        leadingIcon={'account-arrow-right-outline'}
        title={'Переместить'}
        onPress={() => handleItemPress('move')}
      />
      <Menu.Item
        leadingIcon={'delete'}
        title={'Удалить'}
        onPress={() => handleItemPress('delete')}
      />
    </Menu>
  );
};
