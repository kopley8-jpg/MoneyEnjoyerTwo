import { transformCollection } from '@/shared/lib/recordTransform';
import { PartiesData, PartyRef } from '../folder';
import { toBrowserItems } from './toBrowserItems';

export const getChilds = (partyRef: PartyRef, data: PartiesData) => {
  const id = partyRef.type + ':' + partyRef.id;
  return transformCollection(toBrowserItems(data)).filter(
    ([, value]) => value.parentId === id,
  );
};
