import {
  getParentRef,
  PartyBrowserItem,
  PartyRef,
  toBrowserItems,
  usePartiesStore,
} from '@/entities/party';
import {
  BrowserFolders,
  BrowserItem,
  moveBrowserPreset,
  openBrowser,
} from '@/shared/ui/Browser';
import { partyTypeToIcon } from '../../pick-party/model/constants';

export const movePartyWithModal = (parties: PartyRef[]) => {
  openBrowser(close =>
    moveBrowserPreset<PartyBrowserItem>(
      {
        useData: () => toBrowserItems(usePartiesStore(s => s.data)),
        canContain: (item, path, childs) =>
          canContain(item, path, parties, childs),
        isPicked: item =>
          parties.some(ref => partyRefToBrowserId(ref) === item.id),
        rootId: 'folder:root',
        getItemConfig: item => ({
          leftIcon: partyTypeToIcon[item.item.type],
        }),
      },
      close,
    ),
  ).bottomSheet();
};

const canContain = (
  item: BrowserItem<PartyBrowserItem> | 'root',
  path: string[],
  parties: PartyRef[],
  childs?: [string, BrowserItem<PartyBrowserItem>][],
) => {
  if (
    childs &&
    parties.every(ref => childs.some(([id]) => partyRefToBrowserId(ref) === id))
  )
    return false;

  if (item === 'root') return true;

  if (item.item.type === 'party') return false;

  if (item.item.type === 'chain') {
    return parties.every(ref => ref.type === 'party');
  }

  return !parties.some(
    ref => ref.type === 'folder' && path.includes(`folder:${ref.id}`),
  );
};

const partyRefToBrowserId = (ref: PartyRef) => `${ref.type}:${ref.id}`;
