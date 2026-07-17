import type { ZodType } from "zod";

export type StructuredGenerationRequest<T> = {
  schemaName: string;
  schema: ZodType<T>;
  systemPrompt: string;
  input: string;
  maxOutputTokens?: number;
  signal?: AbortSignal;
  metadata: {
    requestId: string;
    organizationId: string;
    workflowId?: string;
    agent: "router" | "knowledge" | "quotation" | "follow_up" | "insights";
    promptVersion: string;
  };
};

export type EmbeddingRequest = {
  texts: readonly string[];
  signal?: AbortSignal;
};

export type AiProvider = {
  generateStructured<T>(request: StructuredGenerationRequest<T>): Promise<T>;
  embed(request: EmbeddingRequest): Promise<readonly (readonly number[])[]>;
};
