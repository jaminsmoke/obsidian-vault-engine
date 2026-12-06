import { describe, expect, test } from "bun:test";
import type { ComposioTool } from "../src/api/composio";
import {
  FUNCTIONAL_GROUP_ORDER,
  functionalGroup,
  functionalGroupRank,
} from "../src/lib/tool-groups";

function tool(slug: string, tags: string[] = []): ComposioTool {
  return { slug, name: slug, description: "", tags };
}

describe("functionalGroup", () => {
  test("separa las funciones habituales de GitHub", () => {
    expect(functionalGroup(tool("GITHUB_LIST_PULL_REQUESTS"))).toBe("Pull requests");
    expect(functionalGroup(tool("GITHUB_CREATE_AN_ISSUE"))).toBe("Issues");
    expect(functionalGroup(tool("GITHUB_CREATE_A_WORKFLOW_DISPATCH_EVENT"))).toBe(
      "Actions y workflows",
    );
    expect(functionalGroup(tool("GITHUB_GET_A_BRANCH"))).toBe("Ramas");
    expect(functionalGroup(tool("GITHUB_CREATE_A_RELEASE"))).toBe("Releases y tags");
    expect(functionalGroup(tool("GITHUB_GET_A_REPOSITORY"))).toBe("Repositorios");
  });

  test("prioriza seguridad y organización sobre repositorios", () => {
    expect(functionalGroup(tool("GITHUB_LIST_SECRET_SCANNING_ALERTS"))).toBe("Seguridad");
    expect(functionalGroup(tool("GITHUB_LIST_ORGANIZATION_MEMBERS"))).toBe(
      "Equipos y miembros",
    );
    expect(functionalGroup(tool("GITHUB_CREATE_A_GIST"))).toBe("Usuarios y perfil");
  });

  test("cubre agentes, codespaces, API, patrocinios y classroom", () => {
    expect(functionalGroup(tool("GITHUB_AGENTS_CREATE_REPO_VARIABLE"))).toBe(
      "Agentes y automatizaciones",
    );
    expect(functionalGroup(tool("GITHUB_GET_CODESPACE"))).toBe("Codespaces");
    expect(functionalGroup(tool("GITHUB_RUN_GRAPHQL_QUERY"))).toBe("API y utilidades");
    expect(functionalGroup(tool("GITHUB_CREATE_SPONSORSHIP"))).toBe("Patrocinios");
    expect(functionalGroup(tool("GITHUB_LIST_CLASSROOMS"))).toBe("Classroom");
  });

  test("separa organizaciones, equipos y colaboradores", () => {
    expect(functionalGroup(tool("GITHUB_GET_AN_ORGANIZATION"))).toBe("Organizaciones");
    expect(functionalGroup(tool("GITHUB_CREATE_A_TEAM"))).toBe("Equipos y miembros");
    expect(functionalGroup(tool("GITHUB_ADD_A_REPOSITORY_COLLABORATOR"))).toBe(
      "Colaboradores e invitaciones",
    );
    expect(functionalGroup(tool("GITHUB_ORGS_CREATE_INVITATION"))).toBe(
      "Colaboradores e invitaciones",
    );
    expect(functionalGroup(tool("GITHUB_LIST_REPOSITORY_INVITATIONS"))).toBe(
      "Colaboradores e invitaciones",
    );
  });

  test("cubre referencias, apps, markdown y utilidades de repositorio", () => {
    expect(functionalGroup(tool("GITHUB_CREATE_A_REFERENCE"))).toBe("Commits y git");
    expect(functionalGroup(tool("GITHUB_DELETE_APP_TOKEN"))).toBe("Apps y tokens");
    expect(functionalGroup(tool("GITHUB_RENDER_MARKDOWN_RAW"))).toBe(
      "Contenido y archivos",
    );
    expect(functionalGroup(tool("GITHUB_GET_GITIGNORE_TEMPLATE"))).toBe("Repositorios");
    expect(functionalGroup(tool("GITHUB_REPOS_GET_HASH_ALGORITHM"))).toBe("Repositorios");
  });

  test("normaliza las etiquetas a los mismos grupos", () => {
    expect(functionalGroup(tool("ACME_LIST", ["Content Management"]))).toBe(
      "Contenido y archivos",
    );
    expect(functionalGroup(tool("ACME_CREATE", ["Issues"]))).toBe("Issues");
  });

  test("lo desconocido cae en Otras", () => {
    expect(functionalGroup(tool("ACME_DO_SOMETHING", ["readonly"]))).toBe("Otras");
  });

  test("Otras siempre va al final", () => {
    expect(functionalGroupRank("Pull requests")).toBe(0);
    expect(functionalGroupRank("Otras")).toBe(FUNCTIONAL_GROUP_ORDER.length - 1);
    expect(functionalGroupRank("Desconocido")).toBe(FUNCTIONAL_GROUP_ORDER.length);
  });
});
