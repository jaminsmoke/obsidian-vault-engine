import { describe, expect, test } from "bun:test";
import { YAML } from "bun";
import { withLocale } from "../../../../core/i18n";
import { parseFrameConfig, parseInlineArgs } from "./helpers";
import {
  asText,
  chartSeries,
  formOptions,
  formatScalar,
  getByPath,
  renderTemplate,
  safeHref,
  templateKeys,
  type ScalarOptions,
} from "../../../../core/data";
import {
  executionErrorMessage,
  isExecutionFailed,
} from "../../../../integrations/others/composio/execution/execution";
import { actionResultValue } from "../../../../integrations/others/composio/execution/action-value";

const parse = (text: string): unknown => YAML.parse(text);

describe("parseFrameConfig", () => {
  test("lee un bloque con props, columnas y args", () => {
    const { config, error } = parseFrameConfig<{
      type?: string;
      tool?: string;
      props?: { path: string; label?: string }[];
      columns?: { path: string }[];
      args?: Record<string, unknown>;
    }>(
      [
        "type: fields",
        "tool: GITHUB_GET_A_REPOSITORY",
        "props:",
        "  - path: full_name",
        "    label: Nombre",
        "columns:",
        "  - path: name",
        "args:",
        "  owner: obsidianmd",
        "  repo: obsidian-releases",
      ].join("\n"),
      parse,
    );

    expect(error).toBeUndefined();
    expect(config.type).toBe("fields");
    expect(config.tool).toBe("GITHUB_GET_A_REPOSITORY");
    expect(config.props?.[0]).toEqual({ path: "full_name", label: "Nombre" });
    expect(config.columns?.[0]?.path).toBe("name");
    expect(config.args?.owner).toBe("obsidianmd");
  });

  test("conserva el error del parser y deja la configuración vacía", () => {
    const parsed = withLocale("es", () => parseFrameConfig("type: [", parse));
    expect(parsed.config).toEqual({});
    expect(parsed.error?.startsWith("YAML no válido:")).toBe(true);
  });

  test("explica que la configuración debe ser un objeto YAML", () => {
    const parsed = withLocale("es", () => parseFrameConfig("- uno\n- dos", parse));
    expect(parsed.config).toEqual({});
    expect(parsed.error).toBe(
      "La configuración del bloque debe ser un objeto YAML con sus claves en líneas separadas.",
    );
  });

  test("conserva el mensaje de un parser que lanza", () => {
    const boom = (): unknown => {
      throw new Error("boom");
    };
    expect(withLocale("en", () => parseFrameConfig("type: value", boom))).toEqual({
      config: {},
      error: "Invalid YAML: boom",
    });
  });

  test("un YAML válido sin tool no produce error de formato", () => {
    const parsed = parseFrameConfig<{ type?: string; tool?: string }>("type: value", parse);
    expect(parsed.error).toBeUndefined();
    expect(parsed.config.tool).toBeUndefined();
  });
});

describe("getByPath", () => {
  const data = {
    full_name: "obsidianmd/obsidian-releases",
    user: { login: "jaminsmoke" },
    items: [{ number: 7 }, { number: 9 }],
  };

  test("sin path devuelve el objeto completo", () => {
    expect(getByPath(data)).toBe(data);
  });

  test("lee rutas anidadas", () => {
    expect(getByPath(data, "user.login")).toBe("jaminsmoke");
  });

  test("lee índices con corchetes y con punto", () => {
    expect(getByPath(data, "items[1].number")).toBe(9);
    expect(getByPath(data, "items.0.number")).toBe(7);
  });

  test("devuelve undefined si la ruta no existe", () => {
    expect(getByPath(data, "user.email")).toBeUndefined();
    expect(getByPath(data, "items[5]")).toBeUndefined();
    expect(getByPath(data, "full_name.length")).toBeUndefined();
  });
});

describe("renderTemplate", () => {
  test("sustituye campos y deja vacío lo que falta", () => {
    const data = { full_name: "obsidianmd/obsidian-releases", stargazers_count: 0 };
    expect(renderTemplate("{{full_name}} · ★{{stargazers_count}}", data)).toBe(
      "obsidianmd/obsidian-releases · ★0",
    );
    expect(renderTemplate("{{nada}}aquí", data)).toBe("aquí");
  });
});

describe("formOptions", () => {
  const data = {
    branches: [
      { name: "main", commit: { sha: "a" } },
      { name: "dev", commit: { sha: "b" } },
      { name: "main", commit: { sha: "c" } },
      { name: "", commit: { sha: "d" } },
    ],
  };

  test("extrae valor y etiqueta con rutas", () => {
    expect(
      formOptions(data, { path: "branches", valuePath: "name", labelPath: "name" }),
    ).toEqual([
      { label: "main", value: "main" },
      { label: "dev", value: "dev" },
    ]);
  });

  test("usa el valor como etiqueta si no hay labelPath", () => {
    expect(formOptions(data, { path: "branches", valuePath: "name" })).toEqual([
      { label: "main", value: "main" },
      { label: "dev", value: "dev" },
    ]);
  });

  test("devuelve una lista vacía si la ruta no es un array", () => {
    expect(formOptions(data, { path: "nada" })).toEqual([]);
    expect(formOptions({}, {})).toEqual([]);
  });
});

describe("templateKeys", () => {
  test("encuentra claves anidadas y repetidas", () => {
    expect(
      [...templateKeys({
        owner: "{{owner}}",
        nested: { repo: "{{ repo }}", again: "{{owner}}" },
        list: ["{{frontmatter.repo}}"],
        plain: "sin variables",
      })],
    ).toEqual(["owner", "repo", "frontmatter.repo"]);
  });
});

describe("asText y safeHref", () => {
  test("convierte valores simples", () => {
    expect(asText(null)).toBe("");
    expect(asText(undefined)).toBe("");
    expect(asText(42)).toBe("42");
    expect(asText(false)).toBe("false");
  });

  test("serializa objetos", () => {
    expect(asText({ a: 1 })).toBe('{\n  "a": 1\n}');
  });

  test("solo acepta http y https", () => {
    expect(safeHref("https://example.com")).toBe("https://example.com");
    expect(safeHref("http://example.com")).toBe("http://example.com");
    expect(safeHref("javascript:alert(1)")).toBeNull();
    expect(safeHref("mailto:a@b.c")).toBeNull();
    expect(safeHref("")).toBeNull();
  });
});

describe("chartSeries", () => {
  const data = {
    repositories: [
      { full_name: "a", stargazers_count: 10 },
      { full_name: "b", stargazers_count: 30 },
      { full_name: "c", stargazers_count: "sin número" },
    ],
  };

  test("extrae etiqueta y valor con rutas", () => {
    expect(
      chartSeries(data, {
        path: "repositories",
        labelPath: "full_name",
        valuePath: "stargazers_count",
      }),
    ).toEqual([
      { label: "a", value: 10 },
      { label: "b", value: 30 },
    ]);
  });

  test("sin array devuelve null", () => {
    expect(chartSeries({ a: 1 }, { path: "a" })).toBeNull();
    expect(chartSeries({ a: 1 })).toBeNull();
  });

  test("respeta el límite", () => {
    expect(chartSeries(data, { path: "repositories", valuePath: "stargazers_count", limit: 1 })).toHaveLength(1);
  });

  test("acepta una plantilla de etiqueta", () => {
    expect(
      chartSeries(data, {
        path: "repositories",
        labelTemplate: "repo {{full_name}}",
        valuePath: "stargazers_count",
        limit: 1,
      }),
    ).toEqual([{ label: "repo a", value: 10 }]);
  });
});





describe("executionErrorMessage", () => {
  test("usa el message de GitHub", () => {
    expect(executionErrorMessage({ data: { status: 404, message: "Not Found" } })).toBe(
      "Not Found",
    );
  });

  test("prefiere el error de Composio", () => {
    expect(executionErrorMessage({ error: "boom", data: { message: "Not Found" } })).toBe(
      "boom",
    );
  });
});

describe("isExecutionFailed", () => {
  test("detecta el estado HTTP de GitHub dentro de data", () => {
    expect(isExecutionFailed({ data: { status: 404, message: "Not Found" } })).toBe(true);
    expect(isExecutionFailed({ data: { status: 200 } })).toBe(false);
  });

  test("detecta errores de Composio", () => {
    expect(isExecutionFailed({ error: "boom" })).toBe(true);
    expect(isExecutionFailed({ result_type: "failed" })).toBe(true);
    expect(isExecutionFailed({ result_type: "blocked", message: "hook" })).toBe(true);
    expect(isExecutionFailed({ result_type: "completed", data: { ok: true } })).toBe(false);
  });
});

describe("actionResultValue", () => {
  test("guarda el JSON completo sin idPath", () => {
    expect(actionResultValue({ data: { id: 42, body: "hola" } })).toBe(
      JSON.stringify({ id: 42, body: "hola" }, null, 2),
    );
  });

  test("guarda solo el campo indicado", () => {
    expect(actionResultValue({ data: { id: 42, body: "hola" } }, "id")).toBe("42");
  });

  test("devuelve vacío si el campo no existe", () => {
    expect(actionResultValue({ data: { id: 42 } }, "comment_id")).toBe("");
  });
});

describe("parseInlineArgs", () => {
  test("extrae args.* e infiere tipos", () => {
    expect(
      parseInlineArgs({
        tool: "GITHUB_GET_A_REPOSITORY",
        path: "stargazers_count",
        "args.owner": "jaminsmoke",
        "args.repo": "Freemings",
        "args.per_page": "5",
        "args.draft": "false",
        "args.archived": "true",
      }),
    ).toEqual({
      owner: "jaminsmoke",
      repo: "Freemings",
      per_page: 5,
      draft: false,
      archived: true,
    });
  });

  test("ignora claves que no son args y nombres vacíos", () => {
    expect(parseInlineArgs({ tool: "X", "args.": "nada" })).toEqual({});
  });

  test("no convierte números con formato raro", () => {
    expect(parseInlineArgs({ "args.q": "12abc" })).toEqual({ q: "12abc" });
  });
});

// Bun y Electron no siempre coinciden en la agrupación de miles; se compara con Intl.
const numero = (value: number, decimals: number): string =>
  new Intl.NumberFormat("es-ES", { maximumFractionDigits: decimals }).format(value);

describe("formatScalar", () => {
  const cases: [string, unknown, ScalarOptions, string][] = [
    ["texto", "main", {}, "main"],
    ["número", 1234.5, { format: "number" }, numero(1234.5, 2)],
    ["número con decimales", 1234.567, { format: "number", decimals: 1 }, numero(1234.567, 1)],
    ["número inválido", "abc", { format: "number" }, "abc"],
    ["fecha", "2026-12-05T10:00:00Z", { format: "date" }, "5/12/2026"],
    ["fecha inválida", "no es fecha", { format: "date" }, "no es fecha"],
    [
      "fecha relativa en días",
      "2026-12-04T12:00:00Z",
      { format: "relative", now: Date.parse("2026-12-06T12:00:00Z") },
      "anteayer",
    ],
    [
      "fecha relativa ayer",
      "2026-12-05T12:00:00Z",
      { format: "relative", now: Date.parse("2026-12-06T12:00:00Z") },
      "ayer",
    ],
    [
      "fecha relativa futura",
      "2026-12-06T15:00:00Z",
      { format: "relative", now: Date.parse("2026-12-06T12:00:00Z") },
      "dentro de 3 horas",
    ],
    ["fecha relativa inválida", "no es fecha", { format: "relative" }, "no es fecha"],
    ["booleano verdadero", true, { format: "boolean" }, "Sí"],
    ["booleano falso", false, { format: "boolean" }, "No"],
    ["sha corto", "84fe102abc123", { format: "short" }, "84fe102"],
    ["primera línea", "asunto\ncuerpo", { format: "line" }, "asunto"],
    ["prefijo y sufijo", 3, { prefix: "$", suffix: " /mes" }, "$3 /mes"],
    ["vacío con prefijo", undefined, { prefix: "x" }, "x"],
    ["formato desconocido", "hola", { format: "inventado" }, "hola"],
  ];

  for (const [nombre, value, options, expected] of cases) {
    test(nombre, () => {
      expect(withLocale("es", () => formatScalar(value, options))).toBe(expected);
    });
  }
});
