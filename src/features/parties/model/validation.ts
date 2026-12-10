import {
  getChilds,
  getDescendants,
  PartiesData,
  PartyRef,
  resolvePartyRef,
} from '@/entities/party';
import { ROOT_ID, TreeNode } from '@/shared/tree';

export const validateName = (name: string) => {
  if (name === '') throw new Error('Введите значение');
};

export const assertNameUnique = (
  parentRef: PartyRef,
  parties: PartiesData,
  newName: string,
) => {
  if (
    getChilds(parentRef, parties).entries.some(([, v]) => v.name === newName)
  ) {
    throw Error('Такое название уже существует');
  }
};

export const assertParentExists = (
  parentRef: PartyRef,
  parties: PartiesData,
) => {
  if (parentRef.id !== ROOT_ID) {
    requireParty(parentRef, parties);
  }
};

export const assertNoCycle = (
  folders: Record<string, Omit<TreeNode, 'id'>>,
  folderId: string,
  newParentId: string,
) => {
  const descendants = getDescendants(folderId, folders);
  if (folderId === newParentId || descendants.has(newParentId)) {
    throw new Error('Перемещение папки в своего потомка запрещено');
  }
};

const allowedParents: Record<PartyRef['type'], PartyRef['type'][]> = {
  folder: ['folder'],
  chain: ['folder'],
  party: ['folder', 'chain'],
};

export const assertTypeCanContain = (
  parent: PartyRef,
  partyType: PartyRef['type'],
) => {
  if (!allowedParents[partyType].includes(parent.type)) {
    throw new Error('Размещение запрещено');
  }
};

export const requireParty = (partyRef: PartyRef, parties: PartiesData) => {
  const party = resolvePartyRef(partyRef, parties);
  if (!party) throw new Error('Не существует');
  return party;
};
