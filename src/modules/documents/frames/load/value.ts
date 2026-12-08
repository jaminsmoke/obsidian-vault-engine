import { errorMessage } from "../../../../lib/errors";
import { t } from "../../../../i18n";
import { isWriteTool } from "../helpers";
import type { BaseComposioFrame } from "../base";

export async function loadValue(this: BaseComposioFrame, force: boolean): Promise<void> {
  if (!this.valueEl) return;
  try {
    await this.loadValueInner(force);
  } catch (error) {
    this.renderError(errorMessage(error));
  }
}

export async function loadValueInner(this: BaseComposioFrame, force: boolean): Promise<void> {
  if (!this.valueEl) return;
  const tool = await this.getTool();
  if (isWriteTool(tool)) {
    this.valueEl.setText(t("block.valueReadOnly"));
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
    this.renderValue(tool, cached.result, cached.at);
    return;
  }

  if (this.statusEl) this.statusEl.setText(t("common.loading"));
  try {
    const result = await this.plugin.client.execute(tool.slug, args, this.config.account, {
      origin: "block",
      notePath: this.ctx.sourcePath,
    });
    this.plugin.setCachedBlock(cacheKey, result);
    this.renderValue(tool, result, Date.now());
  } catch (error) {
    this.renderError(errorMessage(error));
  }
}
