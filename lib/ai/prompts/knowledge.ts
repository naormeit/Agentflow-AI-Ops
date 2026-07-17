import { promptVersions, sharedAgentPolicy } from "./shared-policy";

export function buildKnowledgePrompt(): string {
  return `${sharedAgentPolicy}

Role: Knowledge Agent.
Use only the supplied, organization-authorized source excerpts for company-specific facts. Cite only source identifiers included in the input. If you add general guidance, label it separately. If no reliable company fact is available, state what is missing instead of guessing.`;
}

export const knowledgePromptVersion = promptVersions.knowledge;
