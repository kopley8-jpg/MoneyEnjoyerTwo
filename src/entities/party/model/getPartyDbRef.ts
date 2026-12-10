import { database } from '@/shared/api/database';
import { ref } from '@react-native-firebase/database';
import { PartyRef } from './folder';
import { partyTypeToCollection } from './constants';

export const getPartyDbRef = (uid: string, partyRef: PartyRef) => {
  return ref(
    database,
    `users/${uid}/businessData/parties/${
      partyTypeToCollection[partyRef.type]
    }/${partyRef.id}`,
  );
};

export const getPartyCollectionRef = (
  uid: string,
  collection: 'folders' | 'chains' | 'parties',
) => {
  return ref(database, `users/${uid}/businessData/parties/${collection}`);
};
