import type { ComposioTool } from "../api/composio";

/** Orden de presentación de los grupos funcionales; «Otras» siempre al final. */
export const FUNCTIONAL_GROUP_ORDER = [
  "Pull requests",
  "Issues",
  "Actions y workflows",
  "Ramas",
  "Releases y tags",
  "Commits y git",
  "Seguridad",
  "Calidad de código",
  "Campañas de seguridad",
  "Dependencias y SBOM",
  "Licencias y cumplimiento",
  "Copilot",
  "Agentes y automatizaciones",
  "IA e inferencia",
  "Notificaciones y social",
  "Actividad y feeds",
  "Patrocinios",
  "Proyectos y milestones",
  "Paquetes",
  "Despliegues y Pages",
  "Checks y estado",
  "Discusiones",
  "Webhooks",
  "Búsqueda",
  "Migraciones",
  "Codespaces",
  "Classroom",
  "Organizaciones",
  "Equipos y miembros",
  "Colaboradores e invitaciones",
  "Usuarios y perfil",
  "Apps y tokens",
  "API y utilidades",
  "Contenido y archivos",
  "Repositorios",
  "Otras",
];

const RULES: Array<[string, RegExp]> = [
  ["Pull requests", /pull|comment_changes/],
  ["Issues", /issue/],
  ["Actions y workflows", /action|workflow|runner|artifact/],
  ["Ramas", /branch/],
  ["Releases y tags", /releas|tag/],
  ["Commits y git", /commit|_git_|blob|tree|reference/],
  [
    "Seguridad",
    /security|secret[_\s-]?scanning|code[_\s-]?scanning|dependabot|advis|vulnerab|scanning|sarif|vuln/,
  ],
  ["Calidad de código", /code[_\s-]?quality/],
  ["Campañas de seguridad", /campaign/],
  ["Dependencias y SBOM", /sbom|dependency|attestation/],
  ["Licencias y cumplimiento", /codes?[_\s-]?of[_\s-]?conduct|license/],
  ["Copilot", /copilot/],
  ["Agentes y automatizaciones", /agent/],
  ["IA e inferencia", /inference/],
  ["Notificaciones y social", /notif|stargaz|star|watch|subscri|follower/],
  ["Actividad y feeds", /thread|feeds|public_events/],
  ["Patrocinios", /sponsor/],
  ["Proyectos y milestones", /project|milestone/],
  ["Paquetes", /package|registry/],
  ["Despliegues y Pages", /deploy|environment|pages/],
  ["Checks y estado", /check|status/],
  ["Discusiones", /discussion/],
  ["Webhooks", /webhook|hook/],
  ["Búsqueda", /search/],
  ["Migraciones", /migration/],
  ["Codespaces", /codespace|dev_env|dev_secret|dev_container|secret_encryption/],
  ["Classroom", /classroom|assignment/],
  ["Colaboradores e invitaciones", /collaborator|invitation|invite/],
  ["Equipos y miembros", /team|member|block/],
  ["Organizaciones", /organization|organisation|org/],
  ["Usuarios y perfil", /user|profile|follow|gist|who_am_i|validate_credential/],
  ["Apps y tokens", /app|token|authorization|access_restriction/],
  [
    "API y utilidades",
    /graphql|api_root|api_insights|octocat|zen|meta_information|catalog_models|lookup/,
  ],
  ["Contenido y archivos", /content|file|readme|topic|markdown/],
  ["Repositorios", /repos|fork|page_views|ruleset|custom_property|codeowners|gitignore/],
];

/**
 * Agrupa por la función que sugiere el slug (pull requests, issues, actions…).
 * Las apps sin reglas propias caen en «Otras» y se agrupan por su primer tag útil.
 */
export function functionalGroup(tool: ComposioTool): string {
  const haystack = tool.slug.toLowerCase();
  for (const [label, pattern] of RULES) {
    if (pattern.test(haystack)) return label;
  }
  for (const tag of tool.tags ?? []) {
    const lower = tag.toLowerCase();
    for (const [label, pattern] of RULES) {
      if (pattern.test(lower)) return label;
    }
  }
  return "Otras";
}

export function functionalGroupRank(label: string): number {
  const index = FUNCTIONAL_GROUP_ORDER.indexOf(label);
  return index === -1 ? FUNCTIONAL_GROUP_ORDER.length : index;
}
