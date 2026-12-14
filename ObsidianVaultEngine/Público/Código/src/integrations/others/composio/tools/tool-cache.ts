import type { ComposioTool, JsonSchema, JsonSchemaProperty } from "../client";

/** Sube cuando cambia la forma del fichero para invalidar copias antiguas. */
export const TOOL_CACHE_SHAPE = 3;

function compactProperty(property: JsonSchemaProperty): JsonSchemaProperty {
  const compact: JsonSchemaProperty = {};
  if (property.type) compact.type = property.type;
  if (property.description) compact.description = property.description;
  if (Array.isArray(property.enum)) compact.enum = property.enum;
  if (property.default !== undefined) compact.default = property.default;
  return compact;
}

function compactSchema(schema?: JsonSchema): JsonSchema | undefined {
  if (!schema) return undefined;
  const properties: Record<string, JsonSchemaProperty> = {};
  for (const [key, property] of Object.entries(schema.properties ?? {})) {
    properties[key] = compactProperty(property);
  }
  return { type: schema.type, properties, required: schema.required };
}

/**
 * Deja solo lo que usan la lista, el detalle, los formularios y los pines de
 * salida (P268): el resto (versiones, scopes…) era la mayor parte del fichero.
 */
export function compactTool(tool: ComposioTool): ComposioTool {
  return {
    slug: tool.slug,
    name: tool.name,
    description: tool.description,
    toolkit: tool.toolkit
      ? { slug: tool.toolkit.slug, name: tool.toolkit.name, logo: tool.toolkit.logo }
      : undefined,
    input_parameters: compactSchema(tool.input_parameters),
    output_parameters: compactSchema(tool.output_parameters),
    tags: tool.tags,
    no_auth: tool.no_auth,
  };
}
