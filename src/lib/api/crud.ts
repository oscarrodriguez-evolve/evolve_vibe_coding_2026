import { NextRequest, NextResponse } from "next/server";

import { createSupabaseServerClient } from "@/lib/supabase/server";

import type { PrimitiveFieldType, ResourceConfig } from "./resources";

type RecordValue = string | number | null;
type ResourceRecord = Record<string, RecordValue>;
type QueryResponse = {
  data: ResourceRecord | ResourceRecord[] | null;
  error: { message: string } | null;
};
type QueryResult = Promise<QueryResponse>;

type CrudQuery = PromiseLike<QueryResponse> & {
  delete: () => CrudQuery;
  eq: (column: string, value: RecordValue) => CrudQuery;
  insert: (payload: ResourceRecord) => CrudQuery;
  maybeSingle: () => QueryResult;
  order: (field: string, options: { ascending: boolean }) => CrudQuery;
  select: (columns?: string) => CrudQuery;
  single: () => QueryResult;
  update: (payload: ResourceRecord) => CrudQuery;
};

type CrudSupabaseClient = {
  from: (table: string) => CrudQuery;
};

function coerceValue(value: string, type: PrimitiveFieldType): RecordValue {
  if (value === "null") {
    return null;
  }

  if (type === "number") {
    const parsed = Number(value);

    if (Number.isNaN(parsed)) {
      throw new Error(`Invalid numeric value: ${value}`);
    }

    return parsed;
  }

  return value;
}

function parseBodyValue(value: unknown, type: PrimitiveFieldType): RecordValue {
  if (value === null) {
    return null;
  }

  if (type === "number") {
    if (typeof value === "number") {
      return value;
    }

    if (typeof value === "string" && value.trim().length > 0) {
      return coerceValue(value, type);
    }

    throw new Error("Expected numeric value");
  }

  if (typeof value === "string") {
    return value;
  }

  throw new Error("Expected string value");
}

function parseRequestBody(body: unknown, config: ResourceConfig, partial: boolean) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new Error("Body must be a JSON object");
  }

  const parsedBody = body as Record<string, unknown>;
  const payload: ResourceRecord = {};

  for (const field of config.fields) {
    const value = parsedBody[field];

    if (value === undefined) {
      if (!partial) {
        throw new Error(`Missing required field in request body: ${field}`);
      }

      continue;
    }

    payload[field] = parseBodyValue(value, config.fieldTypes[field]);
  }

  const unknownFields = Object.keys(parsedBody).filter((field) => !config.fields.includes(field));

  if (unknownFields.length > 0) {
    throw new Error(`Unknown fields in request body: ${unknownFields.join(", ")}`);
  }

  return payload;
}

function buildCollectionFilters(request: NextRequest, config: ResourceConfig) {
  const filters = config.fields
    .map((field) => {
      const rawValue = request.nextUrl.searchParams.get(field);

      if (rawValue === null) {
        return null;
      }

      return {
        field,
        value: coerceValue(rawValue, config.fieldTypes[field])
      };
    })
    .filter((filter) => filter !== null);

  return filters;
}

function parseOrderBy(request: NextRequest, config: ResourceConfig) {
  const rawOrderBy = request.nextUrl.searchParams.get("orderBy");
  const rawDirection = request.nextUrl.searchParams.get("orderDirection");
  const ascending = rawDirection !== "desc";

  if (!rawOrderBy) {
    return config.defaultOrderBy.map((field) => ({ field, ascending: true }));
  }

  const fields = rawOrderBy
    .split(",")
    .map((field) => field.trim())
    .filter(Boolean);

  for (const field of fields) {
    if (!config.fields.includes(field)) {
      throw new Error(`Unsupported orderBy field: ${field}`);
    }
  }

  return fields.map((field) => ({ field, ascending }));
}

function parsePrimaryKeyValues(rawId: string, config: ResourceConfig) {
  const parts = rawId
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length !== config.primaryKey.length) {
    throw new Error(
      `Expected ${config.primaryKey.length} primary key value(s) in path, received ${parts.length}`
    );
  }

  return config.primaryKey.map((field, index) => ({
    field,
    value: coerceValue(parts[index], config.fieldTypes[field])
  }));
}

function applyPrimaryKeyFilters(
  query: CrudQuery,
  keys: { field: string; value: RecordValue }[]
) {
  let filteredQuery = query;

  for (const key of keys) {
    filteredQuery = filteredQuery.eq(key.field, key.value);
  }

  return filteredQuery;
}

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status });
}

function jsonError(message: string, status = 400) {
  return json({ error: message }, status);
}

export async function listResource(request: NextRequest, config: ResourceConfig) {
  try {
    const supabase = createSupabaseServerClient() as unknown as CrudSupabaseClient;
    const filters = buildCollectionFilters(request, config);
    const orderBy = parseOrderBy(request, config);

    let query = supabase.from(config.tableName).select("*");

    for (const filter of filters) {
      query = query.eq(filter.field, filter.value);
    }

    for (const rule of orderBy) {
      query = query.order(rule.field, { ascending: rule.ascending });
    }

    const { data, error } = await query;

    if (error) {
      return jsonError(error.message, 500);
    }

    const items = Array.isArray(data) ? data : data ? [data] : [];

    return json({
      resource: config.routeSegment,
      count: items.length,
      items
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return jsonError(message);
  }
}

export async function createResource(request: NextRequest, config: ResourceConfig) {
  try {
    const body = await request.json();
    const payload = parseRequestBody(body, config, false);
    const supabase = createSupabaseServerClient() as unknown as CrudSupabaseClient;
    const { data, error } = await supabase.from(config.tableName).insert(payload).select("*").single();

    if (error) {
      return jsonError(error.message, 500);
    }

    return json(data, 201);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return jsonError(message);
  }
}

export async function getResourceById(rawId: string, config: ResourceConfig) {
  try {
    const supabase = createSupabaseServerClient() as unknown as CrudSupabaseClient;
    const keys = parsePrimaryKeyValues(rawId, config);
    const query = applyPrimaryKeyFilters(supabase.from(config.tableName).select("*"), keys);
    const { data, error } = await query.maybeSingle();

    if (error) {
      return jsonError(error.message, 500);
    }

    if (!data) {
      return jsonError("Record not found", 404);
    }

    return json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return jsonError(message);
  }
}

export async function replaceResource(rawId: string, request: NextRequest, config: ResourceConfig) {
  try {
    const body = await request.json();
    const payload = parseRequestBody(body, config, false);
    const keys = parsePrimaryKeyValues(rawId, config);
    const supabase = createSupabaseServerClient() as unknown as CrudSupabaseClient;
    const query = applyPrimaryKeyFilters(supabase.from(config.tableName).update(payload).select("*"), keys);
    const { data, error } = await query.maybeSingle();

    if (error) {
      return jsonError(error.message, 500);
    }

    if (!data) {
      return jsonError("Record not found", 404);
    }

    return json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return jsonError(message);
  }
}

export async function patchResource(rawId: string, request: NextRequest, config: ResourceConfig) {
  try {
    const body = await request.json();
    const payload = parseRequestBody(body, config, true);

    if (Object.keys(payload).length === 0) {
      return jsonError("PATCH body must include at least one field");
    }

    const keys = parsePrimaryKeyValues(rawId, config);
    const supabase = createSupabaseServerClient() as unknown as CrudSupabaseClient;
    const query = applyPrimaryKeyFilters(supabase.from(config.tableName).update(payload).select("*"), keys);
    const { data, error } = await query.maybeSingle();

    if (error) {
      return jsonError(error.message, 500);
    }

    if (!data) {
      return jsonError("Record not found", 404);
    }

    return json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return jsonError(message);
  }
}

export async function deleteResource(rawId: string, config: ResourceConfig) {
  try {
    const keys = parsePrimaryKeyValues(rawId, config);
    const supabase = createSupabaseServerClient() as unknown as CrudSupabaseClient;
    const query = applyPrimaryKeyFilters(supabase.from(config.tableName).delete().select("*"), keys);
    const { data, error } = await query.maybeSingle();

    if (error) {
      return jsonError(error.message, 500);
    }

    if (!data) {
      return jsonError("Record not found", 404);
    }

    return json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return jsonError(message);
  }
}
