import { Modal } from 'react-native-paper';
import { openModalParams } from '../model/store';

export const OpenModalComponent = (params: ReturnType<openModalParams>) => {
  return (
    <Modal visible {...params} style={{ alignItems: 'center' }}>
      {params.render}
    </Modal>
  );
};
