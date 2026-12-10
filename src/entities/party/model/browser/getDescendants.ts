import { TreeNode } from '@/shared/tree';

export const getDescendants = (
  id: string,
  folders: Record<string, Omit<TreeNode, 'id'>>,
) => {
  const folderIdToChildsMap = new Map<string, string[]>();

  for (const [folderId, { parentId }] of Object.entries(folders)) {
    const siblings = folderIdToChildsMap.get(parentId) ?? [];
    folderIdToChildsMap.set(parentId, [...siblings, folderId]);
  }

  const stack = [...(folderIdToChildsMap.get(id) ?? [])];
  let visited = new Set<string>();
  while (stack.length) {
    const currentId = stack.pop()!;
    if (visited.has(currentId)) continue;
    visited.add(currentId);
    stack.push(...(folderIdToChildsMap.get(currentId) ?? []));
  }

  return visited;
};
