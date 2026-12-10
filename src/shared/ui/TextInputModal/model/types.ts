export type TextInputModalProps = {
  title: string;
  value?: string;
  error?: { msg: string; value: string } | null;
  visible: boolean;
  onConfirm: (value: string) => void;
  onDismiss: () => void;
};
