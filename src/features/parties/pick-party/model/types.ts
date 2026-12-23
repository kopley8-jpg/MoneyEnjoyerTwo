import { PartyRef } from '@/entities/party';
import { PARTIES_FOLDER_ACTION_TYPES } from './constants';

export type PartiesBrowserProps = {
  onDismiss: () => void;
  onPick: (partyRef: PartyRef) => void;
};
export type PartiesFolderActionType =
  (typeof PARTIES_FOLDER_ACTION_TYPES)[number];
