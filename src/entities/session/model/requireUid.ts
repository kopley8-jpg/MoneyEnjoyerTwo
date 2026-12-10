import { sessionStore } from './sessionStore';

export const requireUid = () => {
  const uid = sessionStore.getState().firebaseUser?.uid;
  if (!uid) throw new Error('Пользователь не авторизован');
  return uid;
};
