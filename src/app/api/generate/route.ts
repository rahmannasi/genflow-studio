import { NextResponse } from "next/server";
import { getProvider } from "@/lib/providers/registry";
import type { GenerationRequest } from "@/types/generation";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as GenerationRequest;

    if (!body.prompt?.trim()) {
      return NextResponse.json(
        { error: "Prompt is required." },
        { status: 400 }
      );
    }

    const provider = getProvider(body.providerId || "mock");
    const result = await provider.generate(body);

    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Generation failed.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
