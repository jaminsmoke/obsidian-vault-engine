import type { ComposioTool, ComposioToolkitStatus } from "../integrations/others/composio/client";
import { t } from "../core/i18n";

export class CatalogRequest<Item> {
  private current?: { key: string; promise: Promise<Item[]> };

  load(identity: () => string, fetch: (assertCurrent: () => void) => Promise<Item[]>): Promise<Item[]> {
    const key = identity();
    if (this.current?.key === key) return this.current.promise;
    const assertCurrent = () => {
      if (this.current?.promise !== promise || key !== identity()) throw new Error(t("block.connectionChanged"));
    };
    const promise = Promise.resolve().then(() => {
      assertCurrent();
      return fetch(assertCurrent);
    }).finally(() => {
      if (this.current?.promise === promise) this.invalidate();
    });
    this.current = { key, promise };
    return promise;
  }

  invalidate(): void {
    this.current = undefined;
  }
}

const requests = new WeakMap<object, {
  tools: CatalogRequest<ComposioTool>;
  toolkits: CatalogRequest<ComposioToolkitStatus>;
}>();

export function catalogRequests(host: object) {
  let state = requests.get(host);
  if (!state) {
    state = { tools: new CatalogRequest(), toolkits: new CatalogRequest() };
    requests.set(host, state);
  }
  return state;
}
