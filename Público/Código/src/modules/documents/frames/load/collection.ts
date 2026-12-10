import type { ComposioExecutionResult, ComposioTool } from "../../../../integrations/others/composio/client";
import { t } from "../../../../core/i18n";
import { errorMessage } from "../../../../core/runtime/errors";
import { isWriteTool } from "../../../../integrations/others/composio/tools/tool-kind";
import { getByPath } from "../shared/helpers";
import { isExecutionFailed } from "../shared/types";
import { loadCachedResult } from "../../load-cache";
import type { BaseComposioFrame } from "../base/base";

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

  try {
    const loaded = await loadCachedResult(this.plugin, tool, args, {
      force,
      ttl,
      account: this.config.account,
      origin: "block",
      notePath: this.ctx.sourcePath,
      beforeRequest: () => {
        if (this.statusEl) this.statusEl.setText(t("common.loading"));
      },
    });
    this.renderCollection(tool, loaded.result, loaded.at);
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
      const loaded = await loadCachedResult(this.plugin, tool, args, {
        force,
        ttl,
        account: this.config.account,
        origin: "block",
        notePath: this.ctx.sourcePath,
      });
      const result = loaded.result;
      latestAt = loaded.at;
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
  const ttl = this.config.ttl ?? this.plugin.settings.blockCacheTtl;
  try {
    const loaded = await loadCachedResult(this.plugin, tool, args, {
      force,
      ttl,
      account: this.config.account,
      origin: "block",
      notePath: this.ctx.sourcePath,
      beforeRequest: () => {
        if (this.statusEl) this.statusEl.setText(t("common.loading"));
      },
    });
    this.renderFields(tool, loaded.result, loaded.at);
  } catch (error) {
    this.renderError(errorMessage(error));
  }
}
