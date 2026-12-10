import { Folder } from '@/shared/tree';
import { Chain, Party } from '../folder';

export type PartyBrowserItem =
  | (Folder & { type: 'folder' })
  | (Chain & { type: 'chain' })
  | (Party & { type: 'party' });
