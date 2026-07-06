// ---------------------------------------------------------------------------
// Puter.js AI service — no API key, no backend, no cost to you as developer
// Users authenticate with their free Puter account when they first use the app
// puter is loaded globally from the CDN script in index.html
// ---------------------------------------------------------------------------

declare const puter: {
  ai: {
    chat: (
      prompt: string | { role: string; content: string }[],
      options?: { model?: string; stream?: boolean; system?: string }
    ) => Promise<{ message: { content: { text: string }[] | string } }>
  }
}

const MODEL = 'claude-sonnet-4-6'

export async function askAI(system: string, user: string): Promise<string> {
  const response = await puter.ai.chat(user, { model: MODEL, system } as { model: string; system: string })
  const content = response?.message?.content
  if (Array.isArray(content)) return content[0]?.text || ''
  if (typeof content === 'string') return content
  return String(content || '')
}

// ---------------------------------------------------------------------------
// Prompts
// ---------------------------------------------------------------------------

export const PROMPTS = {
  explainBug: `You are a senior software engineer. Analyse the error.
Respond in this EXACT format:

ROOT_CAUSE: one clear sentence

REASONS:
- reason 1
- reason 2
- reason 3

FIX:
\`\`\`
the code fix
\`\`\`

PREVENTION: one concrete tip`,

  reviewCode: `You are a senior code reviewer.
Respond in this EXACT format:

ISSUES:
- issue 1
- issue 2

SUGGESTIONS:
- suggestion 1
- suggestion 2

IMPROVED:
\`\`\`
improved code
\`\`\`

SCORE: X/10`,

  generateTests: `You are a test engineer. Generate Jest/Vitest unit tests.
Respond in this EXACT format:

SUMMARY: one sentence

TESTS:
\`\`\`typescript
// full test suite
\`\`\``,

  debugMate: `You are a senior software engineer debugging a production error.
Respond ONLY with this exact JSON — no markdown, no text outside it:
{
  "meaning": "Plain English. 2-3 sentences.",
  "causes": [
    { "label": "Short cause", "likelihood": "most likely" },
    { "label": "Short cause", "likelihood": "possible" },
    { "label": "Short cause", "likelihood": "worth checking" }
  ],
  "steps": ["Step 1","Step 2","Step 3"],
  "fix_explanation": "1-2 sentences.",
  "fix_code": "code snippet or empty string"
}`,
}
