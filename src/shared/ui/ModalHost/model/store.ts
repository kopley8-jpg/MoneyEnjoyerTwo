import { ReactNode } from 'react';
import { create } from 'zustand';

export type openModalParams = (close: () => void) => {
  render: ReactNode;
  onDismiss?: () => void;
};

type Entry = {
  id: number;
  render: ReactNode;
};

export const modalStackStore = create<{ stack: Entry[] }>(() => ({
  stack: [],
}));

let openedId = 0;

export const pushToModalStack = (
  getRender: (close: () => void) => ReactNode,
) => {
  const id = openedId++;
  const render = getRender(() => closeModal(id));
  modalStackStore.setState(prev => ({
    stack: [...prev.stack, { id, render }],
  }));
};

const closeModal = (id: number) => {
  modalStackStore.setState(s => ({ stack: s.stack.filter(e => e.id !== id) }));
};
