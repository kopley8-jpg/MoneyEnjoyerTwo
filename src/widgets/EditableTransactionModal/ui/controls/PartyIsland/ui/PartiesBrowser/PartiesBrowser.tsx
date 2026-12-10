import { Browser } from '@/shared/ui/Browser';
import { Modal, Portal } from 'react-native-paper';
import { usePartiesBrowserConfig } from './model/usePartiesBrowser';
import { PartiesBrowserProps } from './model/types';
import { PartyBrowserItem } from '@/entities/party';

export const PartiesBrowser = (props: PartiesBrowserProps) => {
  const { visible, onDismiss } = props;
  const { browserItems, browserConfig } = usePartiesBrowserConfig(props);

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
          config={browserConfig}
        />
      </Modal>
    </Portal>
  );
};
