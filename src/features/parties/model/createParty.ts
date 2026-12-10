import { push } from '@react-native-firebase/database';
import { requireUid } from '@/entities/session';
import {
  getParentRef,
  getPartyCollectionRef,
  partyTypeToCollection,
  PartyUnion,
  usePartiesStore,
} from '@/entities/party';
import {
  assertNameUnique,
  assertParentExists,
  validateName,
} from './validation';
import { useTextInputModal } from '@/shared/ui/TextInputModal';

export const createParty = async (party: PartyUnion) => {
  const uid = requireUid();
  const parties = usePartiesStore.getState().data;

  const { type, ...data } = party;
  validateName(party.name);
  assertParentExists(getParentRef(party), parties);
  assertNameUnique(getParentRef(party), parties, party.name);

  await push(getPartyCollectionRef(uid, partyTypeToCollection[type]), data);
};

export const createPartyWithModal = ({
  type,
  parent,
}:
  | { type: 'folder' | 'chain'; parent: string }
  | { type: 'party'; parent: { type: 'folder' | 'chain'; id: string } }) => {
  const open = useTextInputModal.getState().open;
  open({
    title: 'Введите название',
    value: '',
    onConfirm: value => {
      const newVal = value.trim();
      switch (type) {
        case 'folder':
          return createParty({
            type: 'folder',
            name: newVal,
            parentId: parent,
          });
        case 'chain':
          return createParty({
            type: 'chain',
            name: newVal,
            folderId: parent,
          });
        case 'party':
          return createParty({
            type: 'party',
            name: newVal,
            parentType: parent.type,
            parentId: parent.id,
          });
      }
    },
  });
};
