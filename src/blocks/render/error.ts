import { t } from "../../i18n";
import type { BaseComposioBlock } from "../base";

export function renderError(this: BaseComposioBlock, message: string): void {
  if (this.valueEl) {
    this.valueEl.empty();
    this.valueEl.addClass("composio-block-error");
    this.valueEl.setText(message);
  }
  if (this.statusEl) this.statusEl.setText(t("common.error"));
}
