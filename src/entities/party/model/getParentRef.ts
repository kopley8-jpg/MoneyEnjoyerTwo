import { PartyRef, PartyUnion } from './folder';

export const getParentRef = (party: PartyUnion): PartyRef =>
  party.type === 'folder'
    ? { type: 'folder', id: party.parentId }
    : party.type === 'chain'
    ? { type: 'folder', id: party.folderId }
    : { type: party.parentType, id: party.parentId };

export const toParentFields = (type: PartyRef['type'], newParent: PartyRef) => {
  switch (type) {
    case 'folder':
      return { parentId: newParent.id };
    case 'chain':
      return { folderId: newParent.id };
    case 'party':
      return { parentType: newParent.type, parentId: newParent.id };
  }
};
