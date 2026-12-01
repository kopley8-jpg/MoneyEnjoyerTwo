import { mapRecord } from './mapRecord';

export const withType = <T extends object, Type extends string>(
  data: Record<string, T>,
  type: Type,
): Record<string, T & { type: Type }> => {
  return mapRecord<T, T & { type: Type }>(data, ([key, value]) => [
    key,
    { ...value, type },
  ]);
};
