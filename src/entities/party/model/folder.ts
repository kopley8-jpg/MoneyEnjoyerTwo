import { findTreeIssues } from '@/shared/tree/model/findTreeIssues';
import { Folder, ROOT_ID, TreeNodesDBSchema } from '@/shared/tree/model/types';
import z from 'zod';

const PartySchema = z.object({
  parentType: z.union([z.literal('folder'), z.literal('chain')]),
  parentId: z.string(),
  name: z.string(),
});

const ChainSchema = z.object({
  folderId: z.string(),
  name: z.string(),
});

export const PartiesDBSchema = z.preprocess(
  v => v ?? {},
  z
    .object({
      folders: TreeNodesDBSchema.default({}),
      chains: z.record(z.string(), ChainSchema).default({}),
      parties: z.record(z.string(), PartySchema).default({}),
    })
    .superRefine((data, ctx) => {
      const hasFolder = (id: string) => id === ROOT_ID || id in data.folders;
      const hasChain = (id: string) => id in data.chains;

      findTreeIssues(data.folders, ROOT_ID).map(issue =>
        ctx.addIssue({ ...issue, code: 'custom' }),
      );

      Object.entries(data.parties).forEach(([id, party]) => {
        if (
          (party.parentType === 'folder' && !hasFolder(party.parentId)) ||
          (party.parentType === 'chain' && !hasChain(party.parentId))
        ) {
          ctx.addIssue({
            code: 'custom',
            path: ['parties', id, 'parentId'],
            message: `${party.parentType} ${party.parentId} doesn't exist`,
          });
        }
      });

      Object.entries(data.chains).forEach(([id, chain]) => {
        if (!hasFolder(chain.folderId)) {
          ctx.addIssue({
            code: 'custom',
            path: ['chains', id, 'folderId'],
            message: `Folder ${chain.folderId} doesn't exist`,
          });
        }
      });
    }),
);

export type PartiesDb = z.infer<typeof PartiesDBSchema>;
export type PartiesData = PartiesDb;

export type Party = z.infer<typeof PartySchema> & { id: string };

export type Chain = z.infer<typeof ChainSchema> & { id: string };
export type PartyRef =
  | { type: 'folder'; id: string }
  | { type: 'chain'; id: string }
  | { type: 'party'; id: string };

export type PartyUnion =
  | ({ type: 'folder' } & Omit<Folder, 'id'>)
  | ({ type: 'chain' } & Omit<Chain, 'id'>)
  | ({ type: 'party' } & Omit<Party, 'id'>);
