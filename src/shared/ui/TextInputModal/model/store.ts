import { create } from 'zustand';

// shared/ui/TextInputModal/model/store.ts
type State = {
  visible: boolean;
  params: OpenTextInputModalParams | null;
  open: (params: OpenTextInputModalParams) => void;
  close: () => void;
};

export const useTextInputModal = create<State>(set => ({
  visible: false,
  params: null,
  open: params => set({ visible: true, params }),
  close: () => set({ visible: false }), // params остаются на время анимации закрытия
}));

type OpenTextInputModalParams = {
  title: string;
  value?: string;
  onConfirm: (newVal: string) => Promise<void>;
};
