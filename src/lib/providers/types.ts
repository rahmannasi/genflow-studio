import type {
  GenerationRequest,
  GenerationResult
} from "@/types/generation";

export type ProviderModel = {
  id: string;
  name: string;
  kind: "image" | "video";
  pricingLabel: string;
};

export interface GenerationProvider {
  id: string;
  name: string;
  listModels(): Promise<ProviderModel[]>;
  generate(request: GenerationRequest): Promise<GenerationResult>;
  getJobStatus(jobId: string): Promise<GenerationResult>;
}
