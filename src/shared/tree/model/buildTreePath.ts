import { DataValidationIssue } from '@/shared/data-validation/types';
import { findTreeIssues } from './findTreeIssues';

export const buildTreePath = (
  data: Record<string, { parentId: string }>,
  rootId: string,
  id: string,
):
  | { res: 'ok'; path: string[] }
  | { res: 'error'; issues: DataValidationIssue[] } => {
  const issues = findTreeIssues(data, rootId);
  if (issues.length > 0) {
    console.log('[buildtreePath]', issues, rootId);
    return { res: 'error', issues };
  } else {
    return { res: 'ok', path: recurse(data, rootId, id) };
  }
};

const recurse = (
  data: Record<string, { parentId: string }>,
  rootId: string,
  id: string,
): string[] => {
  if (id === rootId) return [rootId];
  return [...recurse(data, rootId, data[id]!.parentId), id];
};
