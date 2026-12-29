export const transformItemsToOptions = <T extends { id: number }>(
  items: T[],
  getLabel: (item: T) => string,
) => items.map((item) => ({ value: String(item.id), label: getLabel(item) }));

export const findItemIdByName = <T extends { id: number; name: string }>(
  items: T[],
  name: T["name"],
) => items.find((item) => item.name === name)?.id.toString() ?? null;
