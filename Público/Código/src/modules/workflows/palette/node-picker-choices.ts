import { nodeFamilies, nodeLibrary, type NodeDefinition, type NodeFamily } from "../nodes/library";

export type FirstStepKind = "family" | "type";

export type FirstStepChoice = {
  kind: FirstStepKind;
  family: NodeFamily;
  definition?: NodeDefinition;
  title: string;
  detail: string;
  icon: string;
  /** Texto completo para fuzzy (nombre, familia, destino, resumen). */
  searchText: string;
};

const familyIcons: Record<NodeFamily, string> = {
  event: "zap",
  call: "workflow",
  control: "git-branch",
  variable: "variable",
  output: "list-tree",
};

export function familyOrder(): NodeFamily[] {
  return Object.keys(nodeFamilies) as NodeFamily[];
}

/** Entradas del primer paso: familias + todos los tipos (búsqueda global). */
export function buildFirstStepChoices(): FirstStepChoice[] {
  const families: FirstStepChoice[] = familyOrder().map((family) => {
    const defs = Object.values(nodeLibrary).filter((d) => d.family === family);
    const titles = defs.map((d) => d.title).join(" · ");
    const label = nodeFamilies[family].label;
    return {
      kind: "family",
      family,
      title: label,
      detail: titles,
      icon: familyIcons[family],
      searchText: `${label} ${titles} ${family}`,
    };
  });

  const types: FirstStepChoice[] = Object.values(nodeLibrary).map((definition) => {
    const familyLabel = nodeFamilies[definition.family].label;
    return {
      kind: "type",
      family: definition.family,
      definition,
      title: definition.title,
      detail: `${familyLabel} · ${definition.help}`,
      icon: definition.icon,
      searchText: `${definition.title} ${familyLabel} ${definition.family} ${definition.type} ${definition.help}`,
    };
  });

  return [...families, ...types];
}

/** Tipos de una familia (segundo paso). */
export function buildFamilyTypeChoices(family: NodeFamily): FirstStepChoice[] {
  return Object.values(nodeLibrary)
    .filter((definition) => definition.family === family)
    .map((definition) => {
      const familyLabel = nodeFamilies[family].label;
      return {
        kind: "type" as const,
        family,
        definition,
        title: definition.title,
        detail: `${familyLabel} · ${definition.help}`,
        icon: definition.icon,
        searchText: `${definition.title} ${familyLabel} ${definition.help}`,
      };
    });
}

/** Filtra por subcadena (case-insensitive) sobre searchText; para tests sin FuzzySuggestModal. */
export function filterFirstStepChoices(
  choices: FirstStepChoice[],
  query: string,
): FirstStepChoice[] {
  const q = query.trim().toLowerCase();
  if (!q) return choices;
  return choices.filter((choice) => choice.searchText.toLowerCase().includes(q));
}
