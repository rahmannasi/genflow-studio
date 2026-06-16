import type { GenerationProvider } from "./types";
import type {
  GenerationRequest,
  GenerationResult
} from "@/types/generation";

export class MockProvider implements GenerationProvider {
  id = "mock";
  name = "Mock Provider";

  async listModels() {
    return [
      {
        id: "mock-image-v1",
        name: "Mock Image v1",
        kind: "image" as const,
        pricingLabel: "Free demo"
      },
      {
        id: "mock-video-v1",
        name: "Mock Video v1",
        kind: "video" as const,
        pricingLabel: "Free demo"
      }
    ];
  }

  async generate(request: GenerationRequest): Promise<GenerationResult> {
    return {
      id: crypto.randomUUID(),
      status: "completed",
      providerId: this.id,
      outputUrl: `https://placehold.co/1280x720/111827/FFFFFF?text=${encodeURIComponent(
        request.prompt.slice(0, 42) || "GenFlow"
      )}`,
      message: "Mock generation completed."
    };
  }

  async getJobStatus(jobId: string): Promise<GenerationResult> {
    return {
      id: jobId,
      status: "completed",
      providerId: this.id,
      message: "Mock job is complete."
    };
  }
}
