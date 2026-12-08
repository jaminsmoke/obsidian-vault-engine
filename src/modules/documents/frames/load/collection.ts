import type { ComposioExecutionResult, ComposioTool } from "../../../../api/composio";
import { t } from "../../../../i18n";
import { errorMessage } from "../../../../lib/errors";
import { getByPath, isWriteTool } from "../helpers";
import { isExecutionFailed } from "../types";
import type { BaseComposioFrame } from "../base";

export async function loadList(this: BaseComposioFrame, force: boolean): Promise<void> {
  if (!this.valueEl) return;
  try {
    await this.loadListInner(force);
  } catch (error) {
    this.renderError(errorMessage(error));
  }
}

export async function loadListInner(this: BaseComposioFrame, force: boolean): Promise<void> {
  if (!this.valueEl) return;
  if (force) this.tablePage = 1;
  const kind =
    this.config.type === "table"
      ? "table"
      : this.config.type === "chart"
        ? "chart"
        : this.config.type === "timeline"
          ? "timeline"
          : "list";
  const tool = await this.getTool();
  if (isWriteTool(tool)) {
    this.valueEl.setText(t("block.collectionReadOnly", { kind }));
    this.valueEl.addClass("composio-block-error");
    return;
  }

  const args = (await this.resolveValue(this.config.args ?? {})) as Record<
    string,
    unknown
  >;
  const ttl = this.config.ttl ?? this.plugin.settings.blockCacheTtl;
  const pages =
    kind === "list" || kind === "table"
      ? Math.min(
          Math.max(Math.trunc(Number(this.config.pages ?? 1)) || 1, 1),
          20,
        )
      : 1;

  if (pages > 1) {
    await this.loadPagedCollection(tool, args, ttl, force);
    return;
  }

  const cacheKey = this.plugin.blockCacheKey(tool.slug, args, this.config.account);
  const cached = force ? null : this.plugin.getCachedBlock(cacheKey, ttl);

  if (cached) {
    this.renderCollection(tool, cached.result, cached.at);
    return;
  }

  if (this.statusEl) this.statusEl.setText(t("common.loading"));
  try {
    const result = await this.plugin.client.execute(tool.slug, args, this.config.account, {
      origin: "block",
      notePath: this.ctx.sourcePath,
    });
    this.plugin.setCachedBlock(cacheKey, result);
    this.renderCollection(tool, result, Date.now());
  } catch (error) {
    this.renderError(errorMessage(error));
  }
}

export async function loadPagedCollection(
  this: BaseComposioFrame,
  tool: ComposioTool,
  baseArgs: Record<string, unknown>,
  ttl: number,
  force: boolean,
): Promise<void> {
  if (!this.valueEl) return;
  const pages = Math.min(
    Math.max(Math.trunc(Number(this.config.pages ?? 1)) || 1, 1),
    20,
  );
  const pageParam = this.config.pageParam || "page";
  const perPage = Number(baseArgs.per_page);
  const combined: unknown[] = [];
  let firstResult: ComposioExecutionResult | null = null;
  let latestAt = Date.now();
  let loadedPages = 0;

  if (this.statusEl) this.statusEl.setText(t("common.loading"));

  for (let page = 1; page <= pages; page += 1) {
    const args = { ...baseArgs, [pageParam]: page };
    try {
      const cacheKey = this.plugin.blockCacheKey(tool.slug, args, this.config.account);
      const cached = force ? null : this.plugin.getCachedBlock(cacheKey, ttl);
      let result = cached?.result;
      if (!result) {
        result = await this.plugin.client.execute(tool.slug, args, this.config.account, {
          origin: "block",
          notePath: this.ctx.sourcePath,
        });
        this.plugin.setCachedBlock(cacheKey, result);
      }
      latestAt = cached?.at ?? Date.now();
      firstResult ??= result;

      if (isExecutionFailed(result)) {
        if (page === 1) {
          this.renderCollection(tool, result, latestAt);
          return;
        }
        break;
      }

      const data = result.data ?? result;
      const raw = this.config.path ? getByPath(data, this.config.path) : data;
      if (!Array.isArray(raw)) {
        if (page === 1) {
          throw new Error(t("block.listNeedPathShort"));
        }
        break;
      }
      if (raw.length === 0) break;
      combined.push(...(raw as unknown[]));
      loadedPages += 1;
      if (!(perPage > 0) || raw.length < perPage) break;
    } catch (error) {
      if (page > 1) break;
      throw error;
    }
  }

  if (!firstResult) {
    throw new Error(t("block.listNeedPathShort"));
  }
  this.renderCollection(tool, firstResult, latestAt, combined, loadedPages);
}

export async function loadFields(this: BaseComposioFrame, force: boolean): Promise<void> {
  if (!this.valueEl) return;
  try {
    await this.loadFieldsInner(force);
  } catch (error) {
    this.renderError(errorMessage(error));
  }
}

export async function loadFieldsInner(this: BaseComposioFrame, force: boolean): Promise<void> {
  if (!this.valueEl) return;
  const tool = await this.getTool();
  if (isWriteTool(tool)) {
    this.valueEl.setText(t("block.fieldsReadOnly"));
    this.valueEl.addClass("composio-block-error");
    return;
  }

  const args = (await this.resolveValue(this.config.args ?? {})) as Record<
    string,
    unknown
  >;
  const cacheKey = this.plugin.blockCacheKey(tool.slug, args, this.config.account);
  const ttl = this.config.ttl ?? this.plugin.settings.blockCacheTtl;
  const cached = force ? null : this.plugin.getCachedBlock(cacheKey, ttl);

  if (cached) {
    this.renderFields(tool, cached.result, cached.at);
    return;
  }

  if (this.statusEl) this.statusEl.setText(t("common.loading"));
  try {
    const result = await this.plugin.client.execute(tool.slug, args, this.config.account, {
      origin: "block",
      notePath: this.ctx.sourcePath,
    });
    this.plugin.setCachedBlock(cacheKey, result);
    this.renderFields(tool, result, Date.now());
  } catch (error) {
    this.renderError(errorMessage(error));
  }
}
