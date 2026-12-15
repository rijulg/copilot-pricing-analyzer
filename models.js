// Pricing per 1,000,000 tokens. Source: GitHub Copilot models & pricing docs.
// https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing
// cacheWrite applies to Anthropic only (0 elsewhere). cached = cached input read.
// Auto-generated daily by scripts/update-models.py — do not edit by hand.
const MODELS = [
  // Anthropic
  { id: "haiku-4.5", name: "Claude Haiku 4.5", provider: "Anthropic", tier: "Versatile", input: 1.00, cached: 0.10, cacheWrite: 1.25, output: 5.00 },
  { id: "haiku-5.5", name: "Claude Haiku 5.5 (≤100K)", provider: "Anthropic", tier: "Lightweight", input: 0.10, cached: 0.01, cacheWrite: 0.125, output: 0.50 },
  { id: "haiku-5.5-long", name: "Claude Haiku 5.5 (>100K)", provider: "Anthropic", tier: "Lightweight", input: 0.50, cached: 0.05, cacheWrite: 0.625, output: 2.50 },
  { id: "sonnet-4", name: "Claude Sonnet 4", provider: "Anthropic", tier: "Versatile", input: 3.00, cached: 0.30, cacheWrite: 3.75, output: 15.00 },
  { id: "sonnet-4.6", name: "Claude Sonnet 4.6", provider: "Anthropic", tier: "Versatile", input: 3.00, cached: 0.30, cacheWrite: 3.75, output: 15.00 },
  { id: "opus-4.8", name: "Claude Opus 4.8", provider: "Anthropic", tier: "Powerful", input: 5.00, cached: 0.50, cacheWrite: 6.25, output: 25.00 },
  { id: "opus-5.5", name: "Claude Opus 5.5", provider: "Anthropic", tier: "Powerful", input: 4.00, cached: 0.20, cacheWrite: 5.00, output: 20.00 },
  { id: "sonnet-5", name: "Claude Sonnet 5", provider: "Anthropic", tier: "Versatile", input: 2.00, cached: 0.20, cacheWrite: 2.50, output: 10.00 },
  { id: "sonnet-5.5", name: "Claude Sonnet 5.5", provider: "Anthropic", tier: "Versatile", input: 2.00, cached: 0.10, cacheWrite: 2.50, output: 10.00 },
  { id: "fable-5", name: "Claude Fable 5", provider: "Anthropic", tier: "Powerful", input: 10.00, cached: 1.00, cacheWrite: 12.50, output: 50.00 },
  { id: "fable-5.1", name: "Claude Fable 5.1", provider: "Anthropic", tier: "Powerful", input: 10.00, cached: 0.25, cacheWrite: 12.50, output: 50.00 },
  { id: "fable-5.2", name: "Claude Fable 5.2", provider: "Anthropic", tier: "Powerful", input: 8.00, cached: 0.20, cacheWrite: 10.00, output: 40.00 },
  // OpenAI
  { id: "gpt-5.3-codex", name: "GPT-5.3-Codex", provider: "OpenAI", tier: "Powerful", input: 1.75, cached: 0.175, cacheWrite: 0, output: 14.00 },
  { id: "gpt-5.4-nano", name: "GPT-5.4 nano", provider: "OpenAI", tier: "Lightweight", input: 0.20, cached: 0.02, cacheWrite: 0, output: 1.25 },
  { id: "gpt-5.6-luna", name: "GPT-5.6 Luna (≤200K)", provider: "OpenAI", tier: "Lightweight", input: 0.20, cached: 0.02, cacheWrite: 0, output: 1.20 },
  { id: "gpt-5.6-luna-long", name: "GPT-5.6 Luna (>200K)", provider: "OpenAI", tier: "Lightweight", input: 0.40, cached: 0.04, cacheWrite: 0, output: 1.80 },
  { id: "gpt-5.6-sol", name: "GPT-5.6 Sol (≤272K)", provider: "OpenAI", tier: "Powerful", input: 4.00, cached: 0.40, cacheWrite: 0, output: 20.00 },
  { id: "gpt-5.6-sol-long", name: "GPT-5.6 Sol (>272K)", provider: "OpenAI", tier: "Powerful", input: 8.00, cached: 0.80, cacheWrite: 0, output: 30.00 },
  { id: "gpt-6-astra", name: "GPT-6 Astra (≤272K)", provider: "OpenAI", tier: "Powerful", input: 10.00, cached: 1.00, cacheWrite: 0, output: 50.00 },
  { id: "gpt-6-astra-long", name: "GPT-6 Astra (>272K)", provider: "OpenAI", tier: "Powerful", input: 20.00, cached: 2.00, cacheWrite: 0, output: 75.00 },
  { id: "gpt-6-luna", name: "GPT-6 Luna (≤272K)", provider: "OpenAI", tier: "Lightweight", input: 0.10, cached: 0.01, cacheWrite: 0, output: 0.50 },
  { id: "gpt-6-luna-long", name: "GPT-6 Luna (>272K)", provider: "OpenAI", tier: "Lightweight", input: 0.20, cached: 0.02, cacheWrite: 0, output: 0.75 },
  { id: "gpt-6-sol", name: "GPT-6 Sol (≤272K)", provider: "OpenAI", tier: "Powerful", input: 2.00, cached: 0.20, cacheWrite: 0, output: 10.00 },
  { id: "gpt-6-sol-long", name: "GPT-6 Sol (>272K)", provider: "OpenAI", tier: "Powerful", input: 4.00, cached: 0.40, cacheWrite: 0, output: 15.00 },
  { id: "gpt-6.1-sol", name: "GPT-6.1 Sol (≤272K)", provider: "OpenAI", tier: "Powerful", input: 2.00, cached: 0.10, cacheWrite: 0, output: 10.00 },
  { id: "gpt-6.1-sol-long", name: "GPT-6.1 Sol (>272K)", provider: "OpenAI", tier: "Powerful", input: 4.00, cached: 0.20, cacheWrite: 0, output: 15.00 },
  { id: "gpt-6.1-terra", name: "GPT-6.1 Terra (≤272K)", provider: "OpenAI", tier: "Versatile", input: 1.00, cached: 0.05, cacheWrite: 0, output: 5.00 },
  { id: "gpt-6.1-terra-long", name: "GPT-6.1 Terra (>272K)", provider: "OpenAI", tier: "Versatile", input: 2.00, cached: 0.10, cacheWrite: 0, output: 7.50 },
  { id: "gpt-6.2-astra", name: "GPT-6.2 Astra (≤272K)", provider: "OpenAI", tier: "Powerful", input: 8.00, cached: 0.40, cacheWrite: 0, output: 40.00 },
  { id: "gpt-6.2-astra-long", name: "GPT-6.2 Astra (>272K)", provider: "OpenAI", tier: "Powerful", input: 16.00, cached: 0.80, cacheWrite: 0, output: 60.00 },
  { id: "gpt-6.2-sol", name: "GPT-6.2 Sol (≤272K)", provider: "OpenAI", tier: "Powerful", input: 2.00, cached: 0.10, cacheWrite: 0, output: 10.00 },
  { id: "gpt-6.2-sol-long", name: "GPT-6.2 Sol (>272K)", provider: "OpenAI", tier: "Powerful", input: 4.00, cached: 0.20, cacheWrite: 0, output: 15.00 },
  { id: "gpt-6.3-astra", name: "GPT-6.3 Astra (≤272K)", provider: "OpenAI", tier: "Powerful", input: 8.00, cached: 0.40, cacheWrite: 0, output: 40.00 },
  { id: "gpt-6.3-astra-long", name: "GPT-6.3 Astra (>272K)", provider: "OpenAI", tier: "Powerful", input: 16.00, cached: 0.80, cacheWrite: 0, output: 60.00 },
  // Google
  { id: "gemini-3.8-flash[^gemini-flash-promo]", name: "Gemini 3.8 Flash[^gemini-flash-promo]", provider: "Google", tier: "Versatile", input: 0.75, cached: 0.075, cacheWrite: 0, output: 3.75 },
  { id: "gemini-4-argon", name: "Gemini 4 Argon", provider: "Google", tier: "Powerful", input: 4.00, cached: 0.20, cacheWrite: 0, output: 20.00 },
  { id: "gemini-4-carbon", name: "Gemini 4 Carbon", provider: "Google", tier: "Powerful", input: 4.00, cached: 0.20, cacheWrite: 0, output: 20.00 },
  { id: "gemini-4-hydrogen", name: "Gemini 4 Hydrogen", provider: "Google", tier: "Versatile", input: 1.50, cached: 0.075, cacheWrite: 0, output: 7.50 },
  { id: "gemini-4-neon", name: "Gemini 4 Neon", provider: "Google", tier: "Versatile", input: 3.00, cached: 0.15, cacheWrite: 0, output: 15.00 },
  // Microsoft
  { id: "mai-code-1.1-flash", name: "MAI-Code-1.1-Flash", provider: "Microsoft", tier: "Lightweight", input: 0.20, cached: 0.02, cacheWrite: 0, output: 1.20 },
  { id: "mai-code-2[^mai-code-2-promo]", name: "MAI Code 2[^mai-code-2-promo]", provider: "Microsoft", tier: "Powerful", input: 0.50, cached: 0.025, cacheWrite: 0, output: 2.50 },
  { id: "mai-code-2-flash[^mai-code-2-flash-promo]", name: "MAI Code 2 Flash[^mai-code-2-flash-promo]", provider: "Microsoft", tier: "Lightweight", input: 0.05, cached: 0.005, cacheWrite: 0, output: 0.25 },
  // xAI
  { id: "grok-4.5", name: "Grok 4.5 (≤200K)", provider: "xAI", tier: "Versatile", input: 2.00, cached: 0.50, cacheWrite: 0, output: 6.00 },
  { id: "grok-4.5-long", name: "Grok 4.5 (>200K)", provider: "xAI", tier: "Versatile", input: 4.00, cached: 1.00, cacheWrite: 0, output: 12.00 },
  { id: "grok-4.6", name: "Grok 4.6 (≤200K)", provider: "xAI", tier: "Versatile", input: 2.00, cached: 0.50, cacheWrite: 0, output: 6.00 },
  { id: "grok-4.6-long", name: "Grok 4.6 (>200K)", provider: "xAI", tier: "Versatile", input: 4.00, cached: 1.00, cacheWrite: 0, output: 12.00 },
  { id: "grok-4.7", name: "Grok 4.7 (≤200K)", provider: "xAI", tier: "Versatile", input: 2.00, cached: 0.50, cacheWrite: 0, output: 6.00 },
  { id: "grok-4.7-long", name: "Grok 4.7 (>200K)", provider: "xAI", tier: "Versatile", input: 4.00, cached: 1.00, cacheWrite: 0, output: 12.00 },
];

const COLORS = ["#2f81f7", "#3fb950", "#d29922", "#f85149", "#a371f7", "#39c5cf", "#db61a2", "#e3b341"];
