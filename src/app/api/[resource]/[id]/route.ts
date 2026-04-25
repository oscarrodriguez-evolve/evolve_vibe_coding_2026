import { NextRequest, NextResponse } from "next/server";

import {
  deleteResource,
  getResourceById,
  patchResource,
  replaceResource
} from "@/lib/api/crud";
import { getResourceConfig } from "@/lib/api/resources";

function getConfig(resource: string) {
  return getResourceConfig(resource);
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ resource: string; id: string }> }
) {
  const { resource, id } = await context.params;
  const config = getConfig(resource);

  if (!config) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  return getResourceById(id, config);
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ resource: string; id: string }> }
) {
  const { resource, id } = await context.params;
  const config = getConfig(resource);

  if (!config) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  return replaceResource(id, request, config);
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ resource: string; id: string }> }
) {
  const { resource, id } = await context.params;
  const config = getConfig(resource);

  if (!config) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  return patchResource(id, request, config);
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ resource: string; id: string }> }
) {
  const { resource, id } = await context.params;
  const config = getConfig(resource);

  if (!config) {
    return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  }

  return deleteResource(id, config);
}
