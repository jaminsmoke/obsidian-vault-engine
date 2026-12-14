import { isPathInside } from "../../../../core/data/paths/inside";
import { forwardSlashes } from "../../../../core/data/paths/posix";
import { defaultZoneFolders } from "../run/vault/model";
import type { SubscriptionReference } from "../../kismet/document/subscriptions";
import { noteMatchesFilter } from "./note-match";

export type ReferenceScope = {
  zones?: { private: string; public: string };
  tags?: readonly string[];
};

/**
 * ¿El archivo afectado cae dentro de la referencia de la suscripción (P266)?
 * - `file`: ruta exacta.
 * - `folder`: la carpeta y todo lo que cuelga de ella.
 * - `zone`: la zona `Privado` o `Público`.
 * - `match`: el mismo filtro de `file-open`/`file-modify` (carpeta, glob o `tag:#`).
 */
export function referenceMatches(
  reference: SubscriptionReference, path: string, scope: ReferenceScope = {},
): boolean {
  const target = forwardSlashes(path);
  const value = forwardSlashes(reference.value.trim()).replace(/^\/+/, "").replace(/\/+$/, "");
  if (!target || !value) return false;
  const zones = scope.zones ?? defaultZoneFolders();
  switch (reference.kind) {
    case "file":
      return target.toLowerCase() === value.toLowerCase();
    case "folder":
      return isPathInside(target.toLowerCase(), value.toLowerCase());
    case "zone": {
      const wanted = value.toLowerCase();
      const root = wanted === zones.private.toLowerCase() ? zones.private
        : wanted === zones.public.toLowerCase() ? zones.public
          : value;
      return isPathInside(target.toLowerCase(), root.toLowerCase());
    }
    case "match":
      return noteMatchesFilter(target, value, scope.tags ?? []);
    default:
      return false;
  }
}
