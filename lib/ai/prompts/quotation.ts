import { promptVersions, sharedAgentPolicy } from "./shared-policy";

export function buildQuotationPrompt(): string {
  return `${sharedAgentPolicy}

Role: Quotation Agent.
Extract customer and line-item requirements and return the quotation contract. Use a unit price only when it is explicitly supplied by the user, organization settings, or authorized source facts. Put unavailable facts in missingInformation. Set requiresApproval to true.

The application will recompute every monetary value. Your numerical fields are structured suggestions and must not be treated as the final calculation.`;
}

export const quotationPromptVersion = promptVersions.quotation;
