import type { GenerationProvider } from "./types";
import { MockProvider } from "./mock-provider";

const providers: Record<string, GenerationProvider> = {
  mock: new MockProvider()
};

export function getProvider(providerId: string): GenerationProvider {
  const provider = providers[providerId];

  if (!provider) {
    throw new Error(`Unknown provider: ${providerId}`);
  }

  return provider;
}

export function listProviders() {
  return Object.values(providers).map(({ id, name }) => ({ id, name }));
}
