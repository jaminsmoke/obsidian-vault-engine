import { describe, expect, mock, test } from "bun:test";
import { t, withLocale } from "../../../../core/i18n";
import type { BaseComposioFrame } from "../base/base";
import { renderError } from "./error";

function fakeFrame(value = true, status = true) {
  const element = {
    empty: mock(() => {}),
    addClass: mock((_cls: string) => {}),
    setText: mock((_text: string) => {}),
  };
  const statusEl = { setText: mock((_text: string) => {}) };
  const frame = {
    valueEl: value ? element : null,
    statusEl: status ? statusEl : null,
  } as unknown as BaseComposioFrame;
  return { frame, element, statusEl };
}

describe("renderError", () => {
  test("vacía el valor, marca el error y escribe el mensaje", () => {
    const { frame, element, statusEl } = fakeFrame();
    renderError.call(frame, "algo falló");

    expect(element.empty).toHaveBeenCalledTimes(1);
    expect(element.addClass).toHaveBeenCalledWith("composio-block-error");
    expect(element.setText).toHaveBeenCalledWith("algo falló");
    expect(statusEl.setText).toHaveBeenCalledWith(t("common.error"));
  });

  test("funciona con locale español", () => {
    withLocale("es", () => {
      const { frame, statusEl } = fakeFrame();
      renderError.call(frame, "algo falló");
      expect(statusEl.setText).toHaveBeenCalledWith(t("common.error"));
    });
  });

  test("sin elementos no falla", () => {
    const { frame, element, statusEl } = fakeFrame(false, false);
    expect(() => {
      renderError.call(frame, "x");
    }).not.toThrow();
    expect(element.empty).not.toHaveBeenCalled();
    expect(statusEl.setText).not.toHaveBeenCalled();
  });
});
