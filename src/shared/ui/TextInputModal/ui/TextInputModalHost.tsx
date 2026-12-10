import { Portal } from 'react-native-paper';
import { useTextInputModal } from '../model/store';
import { TextInputModal } from './TextInputModal';
import { useEffect, useState } from 'react';

export const TextInputModalHost = () => {
  const { visible, params, close } = useTextInputModal();
  const [error, setError] = useState<{ msg: string; value: string } | null>(
    null,
  );

  useEffect(() => {
    setError(null);
  }, [visible]);

  if (!visible) return null;

  return (
    <Portal>
      <TextInputModal
        visible={visible}
        title={params?.title ?? ''}
        value={params?.value}
        error={error}
        onDismiss={close}
        onConfirm={async value => {
          try {
            await params?.onConfirm(value);
            close();
          } catch (err) {
            setError({ msg: String(err), value: value });
          }
        }}
      />
    </Portal>
  );
};
