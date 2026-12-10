import { errorMessage } from "../../../../core/runtime/errors";
import { t } from "../../../../core/i18n";
import { isWriteTool } from "../../../../integrations/others/composio/tools/tool-kind";
import { loadCachedResult } from "../../load-cache";
import type { BaseComposioFrame } from "../base/base";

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
    this.renderValue(tool, loaded.result, loaded.at);
  } catch (error) {
    this.renderError(errorMessage(error));
  }
}
