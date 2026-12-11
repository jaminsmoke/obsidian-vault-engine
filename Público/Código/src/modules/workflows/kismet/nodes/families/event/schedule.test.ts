import { describe, expect, test } from "bun:test";
import { formatDuration, localMinute, parseClockTime, parseDuration, parseWeekdays } from "./schedule";

describe("schedule helpers (P244)", () => {
  test("parseDuration usa la unidad por defecto con números y acepta ms/s/m/h", () => {
    expect(parseDuration(3, "s")).toBe(3000);
    expect(parseDuration(15, "m")).toBe(900_000);
    expect(parseDuration("500ms", "s")).toBe(500);
    expect(parseDuration("2 h", "m")).toBe(7_200_000);
    expect(parseDuration("abc", "s")).toBeUndefined();
    expect(parseDuration(-1, "s")).toBeUndefined();
  });

  test("formatDuration elige la unidad más legible", () => {
    expect(formatDuration(3000)).toBe("3s");
    expect(formatDuration(900_000)).toBe("15m");
    expect(formatDuration(7_200_000)).toBe("2h");
    expect(formatDuration(1500)).toBe("1500ms");
  });

  test("parseClockTime normaliza HH:MM y rechaza horas imposibles", () => {
    expect(parseClockTime("9:05")).toBe("09:05");
    expect(parseClockTime("23:59")).toBe("23:59");
    expect(parseClockTime("24:00")).toBeUndefined();
    expect(parseClockTime("09:60")).toBeUndefined();
    expect(parseClockTime(900)).toBeUndefined();
  });

  test("parseWeekdays valida y quita duplicados; null si hay inválidos", () => {
    expect(parseWeekdays(undefined)).toBeUndefined();
    expect(parseWeekdays(["fri", "mon", "mon"])).toEqual(["mon", "fri"]);
    expect(parseWeekdays(["lunes"])).toBeNull();
    expect(parseWeekdays("mon")).toBeNull();
  });

  test("localMinute da hora, día y fecha locales", () => {
    expect(localMinute(new Date("2026-12-11T09:05:30"))).toEqual({ time: "09:05", day: "fri", date: "2026-12-11" });
  });
});
