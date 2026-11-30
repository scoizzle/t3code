import { describe, expect, it } from "vite-plus/test";

import { rankProvidersByMetric, usageIconProvider } from "./usageProviders";

describe("rankProvidersByMetric", () => {
  it("ranks by the selected metric, highest first", () => {
    const totals = [
      { provider: "codex" as const, totalTokens: 100, costUsd: 20 },
      { provider: "claude" as const, totalTokens: 200, costUsd: 10 },
    ];
    const providers = ["codex", "claude"] as const;

    expect(rankProvidersByMetric(providers, totals, "tokens")).toEqual(["claude", "codex"]);
    expect(rankProvidersByMetric(providers, totals, "cost")).toEqual(["codex", "claude"]);
  });

  it("keeps ties in input order without reordering the shared provider list", () => {
    const totals = [
      { provider: "codex" as const, totalTokens: 10, costUsd: 1 },
      { provider: "claude" as const, totalTokens: 10, costUsd: 1 },
      { provider: "grok" as const, totalTokens: 20, costUsd: 2 },
    ];
    const providers = ["claude", "codex", "grok"] as const;

    expect(rankProvidersByMetric(providers, totals, "tokens")).toEqual(["grok", "claude", "codex"]);
    expect(providers).toEqual(["claude", "codex", "grok"]);
  });
});

describe("usageIconProvider", () => {
  it("shows an OpenCode model's upstream provider mark", () => {
    expect(usageIconProvider("opencode", "anthropic/claude-sonnet-4-5")).toBe("claude");
    expect(usageIconProvider("opencode", "claude-agent/claude-sonnet-4-5")).toBe("claude");
    expect(usageIconProvider("opencode", "xai/grok-5")).toBe("grok");
    expect(usageIconProvider("opencode", "openai/gpt-5.5")).toBe("codex");
  });

  it("keeps OpenCode's own gateways and other providers unchanged", () => {
    expect(usageIconProvider("opencode", "opencode/big-pickle")).toBe("opencode");
    expect(usageIconProvider("opencode", "opencode-go/glm-5.3")).toBe("opencode");
    expect(usageIconProvider("opencode", "bare-model-without-a-prefix")).toBe("opencode");
    expect(usageIconProvider("claude", "anthropic/claude-sonnet-4-5")).toBe("claude");
    expect(usageIconProvider("codex", "openai/gpt-5.5")).toBe("codex");
  });
});
