import { PartiesData, PartyRef, PartyUnion } from './folder';

export function resolvePartyRef(
  { type, id }: PartyRef,
  data: PartiesData,
): PartyUnion | null {
  switch (type) {
    case 'folder':
      return data.folders[id] ? { type, ...data.folders[id] } : null;

    case 'chain':
      return data.chains[id] ? { type, ...data.chains[id] } : null;

    case 'party':
      return data.parties[id] ? { type, ...data.parties[id] } : null;
  }
}
