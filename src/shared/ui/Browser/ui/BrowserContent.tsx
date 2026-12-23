import { Text } from 'react-native';
import { BrowserNavigation } from './BrowserNavigation';
import { OpenBrowserParams } from '../model/openBrowser/types';
import { useBrowserState } from '../model/useBrowserState/useBrowserState';
import { useMemo } from 'react';

export const BrowserContent = <Item,>(openParams: OpenBrowserParams<Item>) => {
  const { useData, getConfig, styles } = openParams;
  const data = useData();
  const browser = useBrowserState({ data, ...openParams });
  if (browser === 'error') return <Text>Ошибка</Text>;
  const { mode, navigation, search } = browser;

  const config = getConfig(browser);
  return (
    <>
      {mode === 'navigation' ? (
        <BrowserNavigation
          state={navigation.state}
          config={config}
          styles={styles}
        />
      ) : (
        <Text>poisk</Text>
      )}
      {config.bottomRender && config.bottomRender}
    </>
  );
};
