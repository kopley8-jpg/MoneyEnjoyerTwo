import { useState } from 'react';
import { IconButton, useTheme } from 'react-native-paper';
import { createEmptyDraft, TransactionDraft } from '@/entities/transaction';
import { Change } from '@/shared/lib/form/types';
import { openModal } from '@/shared/ui/ModalHost';
import { EditableTransactionCard } from '@/widgets/EditableTransactionCard';

export const CreateTransactionButton = () => {
  const theme = useTheme();
  const [transaction, setTransaction] = useState<TransactionDraft>(
    createEmptyDraft({ type: 'expense', date: Date.now() }),
  );
  //TODO добавить подгрузку последней транзакции для дефолтов

  const onChange = (change: Change<TransactionDraft>) => {
    setTransaction(prev => ({ ...prev, [change.key]: change.value }));
  };

  return (
    <IconButton
      icon={'plus'}
      size={30}
      iconColor={theme.colors.onBackground}
      onPress={() => {
        openModal(close => ({
          render: (
            <EditableTransactionCard value={transaction} onChange={onChange} />
          ),
          onDismiss: close,
        }));
      }}
    />
  );
};
