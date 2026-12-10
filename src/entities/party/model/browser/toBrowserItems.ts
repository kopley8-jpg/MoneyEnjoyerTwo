import { mapRecord, withType } from '@/shared/lib/recordTransform';
import { PartiesData } from '../folder';

export const toBrowserItems = ({ parties, chains, folders }: PartiesData) => {
  return {
    ...mapRecord(withType(parties, 'party'), ([key, value]) => [
      `party:` + key,
      {
        parentId: value.parentType + ':' + value.parentId,
        name: value.name,
        item: { ...value, id: key },
      },
    ]),
    ...mapRecord(withType(chains, 'chain'), ([key, value]) => [
      `chain:` + key,
      {
        parentId: 'folder:' + value.folderId,
        name: value.name,
        item: { ...value, id: key },
      },
    ]),
    ...mapRecord(withType(folders, 'folder'), ([key, value]) => [
      `folder:` + key,
      {
        parentId: 'folder:' + value.parentId,
        name: value.name,
        item: { ...value, id: key },
      },
    ]),
  };
};
