export const transformCollection = <T>(data: Record<string, T>) => {
  const entries = Object.entries(data);

  return {
    entries,
    map: <Output>(
      onIterate: (entry: [string, T], index: number) => [string, Output],
    ) => {
      return Object.fromEntries(
        entries.map((entry, index) => onIterate(entry, index)),
      );
    },
    filter: (onIterate: (entry: [string, T], index: number) => boolean) => {
      const filtered = entries.filter((entry, index) =>
        onIterate(entry, index),
      );
      return { entries: filtered, record: Object.fromEntries(filtered) };
    },
  };
};
