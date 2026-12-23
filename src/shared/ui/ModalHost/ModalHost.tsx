import { Fragment } from 'react';
import { modalStackStore } from './model/store';
import { Portal } from 'react-native-paper';

export const ModalHost = () => {
  const stack = modalStackStore(s => s.stack);
  return (
    <Portal>
      {stack.map(({ id, render }) => (
        <Fragment key={id}>{render}</Fragment>
      ))}
    </Portal>
  );
};
