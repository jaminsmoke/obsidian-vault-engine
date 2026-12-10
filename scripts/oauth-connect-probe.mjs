/**
 * P11 fase 1: sonda OAuth de Composio Connect (sin guardar secretos).
 * Uso: bun scripts/oauth-connect-probe.mjs
 */
const META_URL = "https://connect.composio.dev/.well-known/oauth-authorization-server";
const REST_TOOLS = "https://backend.composio.dev/api/v3.1/tools?limit=1";
const MCP_URL = "https://connect.composio.dev/mcp";

const REDIRECTS = [
  "obsidian://vault-engine-callback",
  "obsidian://composio-tools-callback",
  "http://127.0.0.1:8765/callback",
  "http://localhost:8765/callback",
];

async function fetchJson(url, init) {
  const res = await fetch(url, init);
  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = text.slice(0, 500);
  }
  return { status: res.status, ok: res.ok, body };
}

function summarizeRegistration(result) {
  if (!result.ok || typeof result.body !== "object" || result.body === null) {
    return { ok: false, status: result.status, detail: result.body };
  }
  const body = result.body;
  return {
    ok: true,
    status: result.status,
    client_id: body.client_id ? `${String(body.client_id).slice(0, 8)}…` : undefined,
    redirect_uris: body.redirect_uris,
    token_endpoint_auth_method: body.token_endpoint_auth_method,
    grant_types: body.grant_types,
  };
}

async function probeRestWithBearer(token) {
  return fetchJson(REST_TOOLS, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
  });
}

async function probeMcpInitialize(token) {
  return fetchJson(MCP_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json, text/event-stream",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        protocolVersion: "2025-06-18",
        capabilities: {},
        clientInfo: { name: "vault-engine-probe", version: "0.0.0" },
      },
    }),
  });
}

const meta = await fetchJson(META_URL);
console.log("=== metadata ===");
console.log(JSON.stringify(meta.body, null, 2));

const registrationEndpoint =
  typeof meta.body === "object" && meta.body && meta.body.registration_endpoint
    ? meta.body.registration_endpoint
    : "https://login.composio.dev/oauth2/register";

console.log("\n=== dynamic registration ===");
const registrations = [];
for (const redirect of REDIRECTS) {
  const result = await fetchJson(registrationEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      client_name: "Obsidian Composio Tools probe",
      redirect_uris: [redirect],
      token_endpoint_auth_method: "none",
      grant_types: ["authorization_code", "refresh_token"],
      response_types: ["code"],
      application_type: "native",
    }),
  });
  const summary = summarizeRegistration(result);
  registrations.push({ redirect, ...summary });
  console.log(JSON.stringify({ redirect, ...summary }, null, 2));
}

console.log("\n=== bearer without login (expect fail) ===");
const bogus = "probe-no-token";
const rest = await probeRestWithBearer(bogus);
const mcp = await probeMcpInitialize(bogus);
console.log(
  JSON.stringify(
    {
      rest: { status: rest.status, body: typeof rest.body === "object" ? rest.body : String(rest.body).slice(0, 200) },
      mcp: { status: mcp.status, body: typeof mcp.body === "object" ? mcp.body : String(mcp.body).slice(0, 200) },
    },
    null,
    2,
  ),
);

console.log(
  JSON.stringify(
    {
      metaOk: meta.ok,
      registrationEndpoint,
      registrations,
      note: "PKCE login interactivo no automatizado aquí; hace falta navegador + callback.",
    },
    null,
    2,
  ),
);
