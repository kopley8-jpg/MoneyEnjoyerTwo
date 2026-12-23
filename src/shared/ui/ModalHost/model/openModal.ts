import { createElement } from 'react';
import { openModalParams, pushToModalStack } from './store';
import { OpenModalComponent } from '../ui/OpenModalComponent';

export const openModal = (getParams: openModalParams) => {
  pushToModalStack(close => {
    const params = getParams(close);
    return createElement(OpenModalComponent, params);
  });
};
