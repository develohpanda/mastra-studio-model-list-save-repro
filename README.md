# Studio Save draft drops model-list changes on the second save

This standalone project reproduces the issue with Studio (`mastra` `1.40.1`) and the unmodified npm release `@mastra/server` `1.85.0`. It contains one code-defined agent with editable instructions and model settings, a static two-entry model list with stable IDs, and an in-memory LibSQL store. No credentials or model calls are needed.

## Run locally

Use Node.js 22.13.0 or newer and npm (verified with Node.js 26.13.1 and npm 10.9.10):

```sh
git clone https://github.com/develohpanda/mastra-studio-model-list-save-repro.git
cd mastra-studio-model-list-save-repro
npm ci
npm run dev
```

Open the Studio URL printed by the CLI (normally `http://localhost:4111`). Keep the server running between saves and reloads. To reset the reproduction, stop and restart the server; the in-memory store starts empty each time.

## Reproduce in Studio

1. Open **Agents → Draft Repro → Editor → System Prompt**. In the right-hand **Config → Models** panel, the first OpenAI model starts at `gpt-4.1-mini`, followed by `gpt-4o-mini`.
2. Replace `Code prompt` with `Prompt A`, change only the first model to `gpt-4.1`, and click **Save draft** in the unsaved-changes bar. Do not click **Save new version** or **Publish**. The “Provider not connected” warning does not prevent saving; do not use Chat.
3. Replace the prompt with `Prompt B`, change only the first model to `gpt-4o` (search and select the exact model name), and click **Save draft** again.
4. Reload the browser tab, then reopen **System Prompt**. The prompt is `Prompt B`, but the first model is back to `gpt-4.1`; it should be `gpt-4o`. The second model remains `gpt-4o-mini` throughout.

## What the API returns

In a browser Network tab with the log preserved across navigation, compare `instructions[0].content` and the `modelId` in `modelList` for `id: "primary"`:

| Request | Sent prompt / first model | Returned prompt / first model |
| --- | --- | --- |
| `POST /api/stored/agents` | `Prompt A` / `gpt-4.1` | HTTP 200: `Prompt A` / `gpt-4.1` |
| `PATCH /api/stored/agents/draft-repro` | `Prompt B` / `gpt-4o` | HTTP 200: `Prompt B` / `gpt-4.1` |
| `GET /api/stored/agents/draft-repro?status=draft` after reload | — | HTTP 200: `Prompt B` / `gpt-4.1` |
