import { PartyRef } from '@/entities/party';
import { getBrowserConfig } from './model/getPartiesBrowserConfig';
import { openBrowser } from '@/shared/ui/Browser';

export const pickParty = (): Promise<PartyRef | null> =>
  new Promise(resolve => {
    openBrowser(close => ({
      ...getBrowserConfig({
        onDismiss() {
          resolve(null);
          close();
        },
        onPick(partyRef) {
          resolve(partyRef);
        },
      }),
      rootId: 'folder:root',
      onModalDismiss() {
        resolve(null);
        close();
      },
    })).modal();
  });
