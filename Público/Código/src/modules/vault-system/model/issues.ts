import { posix } from "../../../core/data/paths/posix";
import { isUnderPrivateZone, isUnderPublicZone } from "./paths";
import type { ContainmentIssue, ProjectVaultSnapshot, VaultZone } from "./types";

/** Ámbito del panel de control al que se le piden problemas. */
export type IssueScope =
  | { kind: "project" }
  | { kind: "zone"; zone: VaultZone; path: string }
  | { kind: "subvault"; path: string };

/** Problemas de contención que afectan al nodo abierto en el panel. */
export function issuesForTarget(
  snapshot: ProjectVaultSnapshot,
  target: IssueScope,
): ContainmentIssue[] {
  if (target.kind === "project") return snapshot.issues;
  const path = posix(target.path);
  if (target.kind === "subvault") {
    return snapshot.issues.filter((issue) => posix(issue.path) === path);
  }
  const zoneFolder =
    target.zone === "private"
      ? snapshot.protocol.zones.private
      : snapshot.protocol.zones.public;
  const inZone = (issuePath: string): boolean =>
    target.zone === "private"
      ? isUnderPrivateZone(issuePath, zoneFolder)
      : isUnderPublicZone(issuePath, zoneFolder);
  return snapshot.issues.filter(
    (issue) => posix(issue.path) === path || inZone(issue.path),
  );
}
