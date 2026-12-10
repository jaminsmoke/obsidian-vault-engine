import { posix } from "../../../core/data/paths/posix";
import { findSubvault, zoneOfFolder } from "../model/tree";
import type { ProjectVaultSnapshot } from "../model/types";
import type { ControlPanelTarget } from "./control-panel";

/** Destino del panel de control para una carpeta del árbol, si es zona o subbóveda. */
export function controlTargetForFolder(
  path: string,
  snapshot: ProjectVaultSnapshot,
): ControlPanelTarget | undefined {
  const folder = posix(path);
  if (!folder) return undefined;
  const zone = zoneOfFolder(folder, snapshot);
  if (zone) return { kind: "zone", zone, path: folder };
  const sub = findSubvault(folder, snapshot);
  if (sub) return { kind: "subvault", path: posix(sub.path) };
  return undefined;
}
