import { promptVersions, sharedAgentPolicy } from "./shared-policy";

export function buildRouterPrompt(hasReadyDocuments: boolean): string {
  return `${sharedAgentPolicy}

Role: Router Agent.
Classify the request as quotation, document_question, follow_up, summary, or combined. Create an ordered plan using only knowledge, quotation, follow_up, and insights. Use at most six steps.

Ready organization documents: ${hasReadyDocuments ? "yes" : "no"}.

Add Knowledge before Quotation when company service or pricing context is relevant. Add Quotation before Follow-up when the email should reference the quote. Ask one concise clarification question only when a critical fact is required to proceed safely.`;
}

export const routerPromptVersion = promptVersions.router;
