import { getPartyDbRef, PartyRef, usePartiesStore } from '@/entities/party';
import { getParentRef, toParentFields } from '@/entities/party';
import { requireUid } from '@/entities/session';
import { update } from '@react-native-firebase/database';
import {
  assertNameUnique,
  assertNoCycle,
  assertParentExists,
  assertTypeCanContain,
  requireParty,
  validateName,
} from './model/validation';
import { createPartyWithModal } from './model/createParty';
import { openTextInputModal } from '@/shared/ui/TextInputModal';

export const partiesFeatures = () => {
  return {
    createPartyWithModal,
    party: partyFeatures,
  };
};

export const partyFeatures = (partyRef: PartyRef) => {
  return {
    renameWithModal: () => renameWithModal(partyRef),
  };
};

export const moveParty = async (ref: PartyRef, newParent: PartyRef) => {
  const uid = requireUid();
  const parties = usePartiesStore.getState().data;

  const party = requireParty(ref, parties);

  assertParentExists(newParent, parties);
  assertTypeCanContain(newParent, ref.type); // party нельзя в party, chain нельзя в chain
  assertNameUnique(newParent, parties, party.name);
  if (ref.type === 'folder')
    assertNoCycle(parties.folders, ref.id, newParent.id);

  await update(getPartyDbRef(uid, ref), toParentFields(ref.type, newParent));
};

const renameWithModal = (partyRef: PartyRef) => {
  const parties = usePartiesStore.getState().data;
  const party = requireParty(partyRef, parties);
  openTextInputModal({
    title: 'Переименовать',
    value: party.name,
    onConfirm: newName => renameParty(partyRef, newName.trim()),
  });
};

const renameParty = async (partyRef: PartyRef, newName: string) => {
  const uid = requireUid();
  const parties = usePartiesStore.getState().data;
  const party = requireParty(partyRef, parties);

  validateName(newName);
  assertNameUnique(getParentRef(party), parties, newName);

  await update(getPartyDbRef(uid, partyRef), { name: newName });
};
