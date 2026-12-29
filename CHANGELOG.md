# Changelog

## 0.2.3

### Patch Changes

- 352402d: Publish to the Visual Studio Marketplace with trusted publishing instead of a stored access token. Extension behavior is unchanged.

## 0.2.2

### Patch Changes

- 9c1d904: Point repository, support, and documentation links at the new `copilot-chat-userland/vultr` home. The Marketplace extension ID is unchanged.

## 0.2.1

### Patch Changes

- efb2ee7: Move to DeepSeek V4.1 Flash 1214 and resync the bundled model metadata with the live Vultr Inference catalog.
  
  - Inline suggestions now default to `deepseek-v4.1-flash-1214:free`. Saved 1017 model ids switch to their 1214 successor.
  - Kimi K3.1 Pro and Nemotron prices are updated, and Raon-1 mini offers the `minimal` and `ultra` reasoning efforts it now accepts.

## 0.2.0

### Minor Changes

- f9d83c3: Add opt-in inline suggestions, models.dev capability enrichment, a billed
  capability-probe script, and a fast failure for tool requests on routes that
  advertise no tool support.
  
  Also correct the reasoning-effort lists with live probes (2026-12-03): the
  catalog omits the universally accepted `none`, and `raon-1-mini` advertises a
  `minimal` the API rejects. Inline completions require reasoning-off, so without
  this a thinking model could spend its whole inline budget and return no
  completion.
- 1e73305: Initial release: a native VS Code language-model provider for Vultr Serverless
  Inference with public `/v1/models` discovery, per-model reasoning efforts,
  streaming text, reasoning, function-tool calls, token usage, and authenticated
  subscription usage.

## 0.1.0

- Initial release: native VS Code `LanguageModelChatProvider` for Vultr
  Serverless Inference with public `/v1/models` discovery, per-model reasoning
  efforts, streaming text, reasoning, function-tool calls, token usage, and
  authenticated `/v1/usage` account totals.
