import { Chain, Party } from '@/entities/party';
import { Folder } from '@/shared/tree';

export type PartyBrowserItem =
  | (Folder & { type: 'folder' })
  | (Chain & { type: 'chain' })
  | (Party & { type: 'party' });

export type PartiesBrowserProps = {
  visible: boolean;
  onDismiss: () => void;
  onPick: (id: string) => void;
};
export type PartyActions = 'check' | 'rename' | 'move' | 'delete';
