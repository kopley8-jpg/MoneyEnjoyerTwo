export const partyTypeToIcon = {
  folder: 'folder',
  chain: 'account-multiple',
  party: 'account',
  partyChain: 'home',
};

export const PARTIES_FOLDER_ACTION_TYPES = [
  'rename',
  'move',
  'delete',
  'check',
  'create-folder',
  'create-chain',
  'create-party',
] as const;
