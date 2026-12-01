export const mapRecord = <Input extends any, Output>(
  data: Record<string, Input>,
  onIterate: (entry: [string, Input], index: number) => [string, Output],
) => {
  return Object.fromEntries(
    Object.entries(data).map((entry, index) => onIterate(entry, index)),
  );
};
