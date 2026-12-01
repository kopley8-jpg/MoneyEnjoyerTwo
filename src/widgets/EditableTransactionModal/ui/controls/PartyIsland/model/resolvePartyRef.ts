import { Chain, PartiesData, Party } from '@/entities/party/model/folder';
import { TransactionDraft } from '@/entities/transaction';
import { Folder, ROOT_ID } from '@/shared/tree/model/types';

type ResolvedParty =
  | { type: 'folder'; item: Folder }
  | { type: 'chain'; item: { chain: Chain; folder: Folder | 'root' } }
  | {
      type: 'chain-party';
      item: { folder: Folder | 'root'; chain: Chain; party: Party };
    }
  | { type: 'folder-party'; item: { folder: Folder | 'root'; party: Party } };

export const resolvePartyRef = (
  ref: NonNullable<TransactionDraft['partyRef']>,
  data: PartiesData,
): ResolvedParty | null => {
  const getFolder = (folderId: string | undefined) => {
    if (!folderId || folderId === ROOT_ID) return null;
    const resFolder = data.folders[folderId];
    return resFolder ? { ...resFolder, id: folderId } : null;
  };

  switch (ref.type) {
    case 'folder': {
      const item = data.folders[ref.id];
      return item ? { type: 'folder', item: { ...item, id: ref.id } } : null;
    }
    case 'chain': {
      const chain = data.chains[ref.id];
      const folder = getFolder(chain?.folderId);
      return chain && folder
        ? {
            type: 'chain',
            item: {
              chain: { ...chain, id: ref.id },
              folder: folder,
            },
          }
        : null;
    }
    case 'party': {
      const party = data.parties[ref.id];
      if (!party) return null;
      if (party.parentType === 'chain') {
        const chain = data.chains[party.parentId];
        const folder = getFolder(chain?.folderId);
        return chain && folder
          ? {
              type: 'chain-party',
              item: {
                party: { ...party, id: ref.id },
                chain: { ...chain, id: party.parentId },
                folder: folder,
              },
            }
          : null;
      } else {
        const folder = getFolder(party.parentId);
        return folder
          ? {
              type: 'folder-party',
              item: {
                party: { ...party, id: ref.id },
                folder: folder,
              },
            }
          : null;
      }
    }
  }
};
