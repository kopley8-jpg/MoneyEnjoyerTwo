import { createElement } from 'react';
import { openModal } from '../../ModalHost';
import { TextInputContent } from '../ui/TextInputContent';
import type { OpenTextInputModalParams } from './types';

export const openTextInputModal = (params: OpenTextInputModalParams) => {
  openModal(close => ({
    render: createElement(TextInputContent, { params, close }),
    onDismiss: close,
  }));
};
