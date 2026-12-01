import { Browser } from '@/shared/ui/Browser';
import { IconButton, Modal, Portal } from 'react-native-paper';
import { usePartiesBrowserConfig } from './model/usePartiesBrowser';
import { PartiesBrowserProps, PartyBrowserItem } from './model/types';
import { View } from 'react-native';
import { PartyRight } from './ui/PartyRight';
import { partyTypeToIcon } from './model/constants';
export const PartiesBrowser = (props: PartiesBrowserProps) => {
  const { visible, onDismiss } = props;
  const {
    browserItems,
    browserConfig: { onCloseButtonPress, renderItemConfig },
  } = usePartiesBrowserConfig(props);

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        style={{ alignItems: 'center' }}
      >
        <Browser<PartyBrowserItem>
          data={browserItems}
          rootId="folder:root"
          config={{
            breadCrumb: {
              rootIcon: 'account',
              rootName: 'Стороны',
            },
            onCloseButtonPress,
            renderItemConfig(item, ctx) {
              const { type } = item.item;
              const { onPress, action } = renderItemConfig(item, ctx);
              return {
                itemConfig: {
                  leftIcon: partyTypeToIcon[type],
                  onPress,
                  onRight: () => action && <PartyRight onPress={action} />,
                },
              };
            },
          }}
        />
      </Modal>
    </Portal>
  );
};
