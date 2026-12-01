import { Agent } from '@mastra/core/agent';
import { Mastra } from '@mastra/core/mastra';
import { MastraEditor } from '@mastra/editor';
import { LibSQLStore } from '@mastra/libsql';

const draftRepro = new Agent({
  id: 'draft-repro',
  name: 'Draft Repro',
  instructions: 'Code prompt',
  editor: { instructions: true, model: true },
  model: [
    { id: 'primary', model: 'openai/gpt-4.1-mini' },
    { id: 'fallback', model: 'openai/gpt-4o-mini' },
  ],
});

export const mastra = new Mastra({
  agents: { draftRepro },
  editor: new MastraEditor(),
  storage: new LibSQLStore({ id: 'repro', url: 'file::memory:' }),
});
