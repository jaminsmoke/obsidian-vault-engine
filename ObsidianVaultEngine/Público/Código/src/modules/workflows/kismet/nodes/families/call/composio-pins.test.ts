import { describe, expect, test } from "bun:test";
import { setLocaleOverride } from "../../../../../../core/i18n";
import type { JsonSchema } from "../../../../../../integrations/others/composio/client";
import {
  assertAccountAlias, composioInputPins, composioOptionalKeys, isPlainSecret, resolveComposioAccount, schemaPinType, staleArgKeys, toolOutputType,
} from "./composio-pins";

const schema: JsonSchema = {
  type: "object",
  required: ["owner", "count"],
  properties: {
    owner: { type: "string" },
    count: { type: "integer" },
    active: { type: "boolean" },
    labels: { type: "array", items: { type: "string" } },
    meta: { type: "object" },
    extra: {},
  },
};

describe("pines dinámicos de Composio (P264)", () => {
  test("los obligatorios salen como pines y los opcionales solo si se promueven", () => {
    expect(composioInputPins(schema).map((pin) => `${pin.key}:${pin.type.name}${pin.type.element ? `<${pin.type.element}>` : ""}:${pin.required}`))
      .toEqual(["owner:String:true", "count:Number:true"]);
    expect(composioOptionalKeys(schema)).toEqual(["active", "labels", "meta", "extra"]);
    const promoted = composioInputPins(schema, ["labels", "extra"]);
    expect(promoted.map((pin) => pin.key)).toEqual(["owner", "count", "labels", "extra"]);
    expect(promoted.find((pin) => pin.key === "labels")?.type).toEqual({ name: "Array", element: "String" });
    expect(schemaPinType({ type: "boolean" }).name).toBe("Boolean");
    expect(schemaPinType({ type: "object" }).name).toBe("Object");
    expect(schemaPinType(undefined).name).toBe("Any");
  });

  test("el contrato de salida tipa el pin result (P268)", () => {
    expect(toolOutputType(false, undefined)).toEqual({ name: "Object" });
    expect(toolOutputType(true, undefined)).toEqual({ name: "Array", element: "Object" });
    expect(toolOutputType(false, { type: "string" })).toEqual({ name: "String" });
    expect(toolOutputType(false, { type: "array", items: { type: "string" } })).toEqual({ name: "Array", element: "String" });
    // Un objeto no llega a `Any`: sin más pistas, la salida es `Object`.
    expect(toolOutputType(false, { type: "object", properties: { a: { type: "string" } } })).toEqual({ name: "Object" });
    expect(toolOutputType(false, {})).toEqual({ name: "Object" });
  });

  test("un cable no hace falta para conservar args viejos si el esquema cambió", () => {
    expect(staleArgKeys({ owner: "a", gone: 1 }, schema)).toEqual(["gone"]);
    expect(staleArgKeys({ owner: "a" }, undefined)).toEqual([]);
  });

  test("la cuenta vacía usa la única del toolkit y varias piden elegir", () => {
    setLocaleOverride("es");
    try {
      const accounts = [
        { id: "ca_1", toolkit: "github", alias: "trabajo" },
        { id: "ca_2", toolkit: "gmail" },
      ];
      expect(resolveComposioAccount({ toolkit: "github", accounts, aliases: {} })).toEqual({ accountId: "ca_1" });
      expect(resolveComposioAccount({ account: "trabajo", accounts, aliases: {} })).toEqual({ accountId: "ca_1" });
      expect(resolveComposioAccount({ account: "oficina", accounts, aliases: { oficina: "ca_9" } })).toEqual({ accountId: "ca_9" });
      expect(resolveComposioAccount({ toolkit: "slack", accounts: [], aliases: {} })).toEqual({});
      expect(resolveComposioAccount({ accounts, aliases: {} })).toEqual({});
      expect(() => resolveComposioAccount({
        toolkit: "github",
        accounts: [{ id: "ca_1", toolkit: "github" }, { id: "ca_2", toolkit: "github" }],
      })).toThrow(/elige una cuenta/i);
    } finally {
      setLocaleOverride(null);
    }
  });

  test("un secreto no se acepta como cuenta", () => {
    expect(isPlainSecret("ak_live_secret")).toBe(true);
    expect(isPlainSecret("trabajo")).toBe(false);
    setLocaleOverride("en");
    try {
      expect(() => assertAccountAlias("ak_live_secret")).toThrow(/API key/);
    } finally {
      setLocaleOverride(null);
    }
  });
});
