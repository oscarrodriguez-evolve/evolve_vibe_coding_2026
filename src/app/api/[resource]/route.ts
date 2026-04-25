import { NextRequest, NextResponse } from "next/server";

import { createResource, listResource } from "@/lib/api/crud";
import { getResourceConfig } from "@/lib/api/resources";

function getConfig(resource: string) {
  return getResourceConfig(resource);
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ resource: string }> }
) {
  const { resource } = await context.params;
  const config = getConfig(resource);

  if (!config) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  return listResource(request, config);
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ resource: string }> }
) {
  const { resource } = await context.params;
  const config = getConfig(resource);

  if (!config) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  return createResource(request, config);
}
