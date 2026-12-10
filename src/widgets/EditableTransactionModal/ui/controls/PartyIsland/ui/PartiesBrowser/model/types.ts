import { PARTIES_FOLDER_ACTION_TYPES } from './constants';

export type PartiesBrowserProps = {
  visible: boolean;
  onDismiss: () => void;
  onPick: (id: string) => void;
};
export type PartiesFolderActionType =
  (typeof PARTIES_FOLDER_ACTION_TYPES)[number];
