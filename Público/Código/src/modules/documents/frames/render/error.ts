import { t } from "../../../../core/i18n";
import type { BaseComposioFrame } from "../base/base";

export function renderError(this: BaseComposioFrame, message: string): void {
  if (this.valueEl) {
    this.valueEl.empty();
    this.valueEl.addClass("composio-block-error");
    this.valueEl.setText(message);
  }
  if (this.statusEl) this.statusEl.setText(t("common.error"));
}
