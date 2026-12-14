import { describe, expect, test } from "bun:test";
import { mountBehindActionGate } from "./action-gate";

describe("mountBehindActionGate (P166)", () => {
  test("sin permiso no monta y deja la puerta", async () => {
    let mounted = 0;
    let gate: (() => void) | undefined;
    let statuses = 0;

    const auto = await mountBehindActionGate(
      {
        autoLoadAllowed: () => false,
        createValueStatus: () => { statuses += 1; },
        renderManualLoadGate: (onLoad) => { gate = onLoad; },
      },
      true,
      async () => { mounted += 1; },
      () => {},
    );

    expect(auto).toBe(false);
    expect(mounted).toBe(0);
    expect(statuses).toBe(1);
    expect(typeof gate).toBe("function");
  });

  test("al pulsar Cargar limpia la puerta y monta una sola vez", async () => {
    let mounted = 0;
    let cleared = 0;
    let gate: (() => void) | undefined;

    const auto = await mountBehindActionGate(
      {
        autoLoadAllowed: () => false,
        createValueStatus: () => {},
        renderManualLoadGate: (onLoad) => { gate = onLoad; },
      },
      false,
      async () => { mounted += 1; },
      () => { cleared += 1; },
    );
    expect(auto).toBe(false);

    gate?.();
    gate?.();
    await Promise.resolve();

    expect(cleared).toBe(2);
    expect(mounted).toBe(2);
  });

  test("con permiso monta directamente y no pinta puerta", async () => {
    let mounted = 0;
    let gated = false;

    const auto = await mountBehindActionGate(
      {
        autoLoadAllowed: () => true,
        createValueStatus: () => {},
        renderManualLoadGate: () => { gated = true; },
      },
      false,
      async () => { mounted += 1; },
      () => {},
    );

    expect(auto).toBe(true);
    expect(mounted).toBe(1);
    expect(gated).toBe(false);
  });
});
