import { promptVersions, sharedAgentPolicy } from "./shared-policy";

export function buildInsightsPrompt(): string {
  return `${sharedAgentPolicy}

Role: Insights Agent.
Write one concise daily business summary using only the supplied calculated metrics and recent activity labels. Copy all quantities exactly. Label time saved as estimated. Include at most one practical next-action cue and never invent performance claims.`;
}

export const insightsPromptVersion = promptVersions.insights;
