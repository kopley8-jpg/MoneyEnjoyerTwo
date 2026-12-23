export type TextInputModalProps = {
  title: string;
  value?: string;
  error?: { msg: string; value: string } | null;
  onConfirm: (value: string) => void;
  onDismiss: () => void;
};

export type OpenTextInputModalParams = {
  title: string;
  value?: string;
  onConfirm: (newVal: string) => Promise<void>;
};
