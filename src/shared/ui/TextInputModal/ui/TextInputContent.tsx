import { useState } from 'react';
import type { OpenTextInputModalParams } from '../model/types';
import { TextInputForm } from './TextInputForm';

export const TextInputContent = ({
  params,
  close,
}: {
  params: OpenTextInputModalParams;
  close: () => void;
}) => {
  const { title, value, onConfirm } = params;
  const [error, setError] = useState<{ msg: string; value: string } | null>(
    null,
  );
  return (
    <TextInputForm
      title={title}
      value={value}
      error={error}
      onDismiss={close}
      onConfirm={async newValue => {
        try {
          await onConfirm(newValue);
          close();
        } catch (err) {
          setError({ msg: String(err), value: newValue });
        }
      }}
    />
  );
};
