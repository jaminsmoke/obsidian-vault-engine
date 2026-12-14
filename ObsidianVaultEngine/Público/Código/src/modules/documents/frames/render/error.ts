import { t } from "../../../../core/i18n";
import type { BaseFrame } from "../base/base";

export function renderError(this: BaseFrame, message: string): void {
  if (this.valueEl) {
    this.valueEl.empty();
    this.valueEl.addClass("ve-block-error");
    this.valueEl.setText(message);
  }
  if (this.statusEl) this.statusEl.setText(t("common.error"));
}
