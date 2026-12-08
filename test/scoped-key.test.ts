import { describe, expect, test } from "bun:test";
import { withLocale } from "../src/i18n";
import {
  missingPermissionFromDetail,
  SCOPED_KEY_MIN_PERMISSIONS,
  scopedKeySettingsHint,
} from "../src/lib/scoped-key";

describe("SCOPED_KEY_MIN_PERMISSIONS", () => {
  test("cubre las cuatro áreas que usa el plugin", () => {
    const areas = SCOPED_KEY_MIN_PERMISSIONS.map((item) => item.area);
    expect(areas).toEqual([
      "Session management",
      "Session tool execution",
      "Connected accounts",
      "Tools",
    ]);
  });
});

describe("scopedKeySettingsHint", () => {
  test("enumera los permisos mínimos en español", () => {
    const hint = withLocale("es", scopedKeySettingsHint);
    expect(hint).toMatch(/Session management/);
    expect(hint).toMatch(/solo lectura/);
    expect(hint).toMatch(/IP/);
  });

  test("enumera los permisos mínimos en inglés", () => {
    const hint = withLocale("en", scopedKeySettingsHint);
    expect(hint).toMatch(/Session management \(read and write\)/);
    expect(hint).toMatch(/read only/);
  });
});

describe("missingPermissionFromDetail", () => {
  test("elige el nombre más específico cuando hay solapamiento", () => {
    expect(
      missingPermissionFromDetail("need Session tool execution write"),
    ).toBe("Session tool execution");
  });

  test("devuelve null si no reconoce ningún área", () => {
    expect(missingPermissionFromDetail("forbidden")).toBeNull();
  });

  test("reconoce el slug con guiones bajos de un 403 real", () => {
    expect(
      missingPermissionFromDetail(
        'This route requires "auth_configs" read access, but the key has no access for "auth_configs".',
      ),
    ).toBe("Auth configs");
  });
});
