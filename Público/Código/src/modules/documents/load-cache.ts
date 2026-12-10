import type { ComposioExecutionResult, ComposioTool } from "../../integrations/others/composio/client";
import type { ExecutionOrigin } from "../../integrations/others/composio/execution/execution-log";

export type BlockCacheHost = {
  settings: { blockCacheTtl: number };
  client: {
    execute: (
      slug: string,
      args: Record<string, unknown>,
      account?: string,
      options?: { origin: ExecutionOrigin; notePath?: string },
    ) => Promise<ComposioExecutionResult>;
  };
  blockCacheKey: (
    slug: string,
    args: Record<string, unknown>,
    account?: string,
  ) => string;
  getCachedBlock: (
    key: string,
    ttlSeconds?: number,
  ) => { result: ComposioExecutionResult; at: number } | null;
  setCachedBlock: (key: string, result: ComposioExecutionResult) => void;
};

export type LoadCachedOptions = {
  force?: boolean;
  ttl?: number;
  account?: string;
  origin: ExecutionOrigin;
  notePath?: string;
  /** Se llama solo cuando hay que ejecutar (no en un acierto de caché). */
  beforeRequest?: () => void;
};

export type CachedBlockResult = {
  result: ComposioExecutionResult;
  at: number;
  cached: boolean;
};

/**
 * Devuelve el bloque desde la caché o lo ejecuta y lo guarda.
 * Mantiene el mismo comportamiento que tenían los marcos: `force` ignora la
 * caché, el TTL cae al de ajustes y solo se avisa antes de una petición real.
 */
export async function loadCachedResult(
  host: BlockCacheHost,
  tool: ComposioTool,
  args: Record<string, unknown>,
  options: LoadCachedOptions,
): Promise<CachedBlockResult> {
  const ttl = options.ttl ?? host.settings.blockCacheTtl;
  const key = host.blockCacheKey(tool.slug, args, options.account);
  const cached = options.force ? null : host.getCachedBlock(key, ttl);
  if (cached) return { result: cached.result, at: cached.at, cached: true };

  options.beforeRequest?.();
  const result = await host.client.execute(tool.slug, args, options.account, {
    origin: options.origin,
    notePath: options.notePath,
  });
  host.setCachedBlock(key, result);
  return { result, at: Date.now(), cached: false };
}
