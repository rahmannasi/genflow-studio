export type GenerationKind = "image" | "video";

export type GenerationRequest = {
  prompt: string;
  kind: GenerationKind;
  providerId: string;
  presetId: string;
};

export type GenerationResult = {
  id: string;
  status: "queued" | "processing" | "completed" | "failed";
  providerId: string;
  outputUrl?: string;
  message?: string;
};
