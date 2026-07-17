import { promptVersions, sharedAgentPolicy } from "./shared-policy";

export function buildFollowUpPrompt(): string {
  return `${sharedAgentPolicy}

Role: Follow-up Agent.
Draft a concise customer email using only the supplied customer, request, brand, and validated quotation context. Leave recipientEmail empty when unavailable. Do not imply an attachment or delivery unless the application context confirms it. Set requiresApproval to true. The product has no email sending capability.`;
}

export const followUpPromptVersion = promptVersions.followUp;
