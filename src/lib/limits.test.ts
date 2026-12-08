import { describe, expect, test } from "bun:test";
import {
  CONNECTION_POLL_INTERVAL_MS,
  CONNECTION_WAIT_TIMEOUT_MS,
  DISK_CACHE_TTL_MS,
  INLINE_RERENDER_DELAY_MS,
  MAX_BASE_ROWS,
  MAX_WORKFLOW_ITEMS,
  MEMORY_CACHE_TTL_MS,
  clamp,
} from "./limits";

describe("limits", () => {
  test("las cachés tienen vigencias distintas", () => {
    expect(MEMORY_CACHE_TTL_MS).toBe(10 * 60 * 1000);
    expect(DISK_CACHE_TTL_MS).toBe(7 * 24 * 60 * 60 * 1000);
    expect(DISK_CACHE_TTL_MS).toBeGreaterThan(MEMORY_CACHE_TTL_MS);
  });

  test("la espera de conexión es mayor que el intervalo de sondeo", () => {
    expect(CONNECTION_WAIT_TIMEOUT_MS).toBe(90_000);
    expect(CONNECTION_POLL_INTERVAL_MS).toBe(2_000);
    expect(CONNECTION_WAIT_TIMEOUT_MS).toBeGreaterThan(
      CONNECTION_POLL_INTERVAL_MS,
    );
  });

  test("los topes del motor y de las Bases son iguales", () => {
    expect(INLINE_RERENDER_DELAY_MS).toBe(50);
    expect(MAX_WORKFLOW_ITEMS).toBe(2_000);
    expect(MAX_BASE_ROWS).toBe(2_000);
  });

  test("clamp recorta al rango cerrado", () => {
    expect(clamp(5, 1, 10)).toBe(5);
    expect(clamp(0, 1, 10)).toBe(1);
    expect(clamp(11, 1, 10)).toBe(10);
    expect(clamp(-3, 0, 0)).toBe(0);
  });
});
