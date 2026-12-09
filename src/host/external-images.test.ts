import { describe, expect, mock, test } from "bun:test";
import { allowImageHost } from "./external-images";

function fakePlugin(hosts: string[] = []) {
  const saveSettings = mock(async () => {});
  const plugin = {
    settings: { dominiosImagenPermitidos: hosts },
    saveSettings,
  };
  return { plugin, saveSettings };
}

describe("allowImageHost", () => {
  test("añade hosts nuevos sin duplicar y guarda", async () => {
    const { plugin, saveSettings } = fakePlugin(["cdn.example.com"]);
    await allowImageHost.call(plugin, "Nuevo.example.com\ncdn.example.com");
    expect(plugin.settings.dominiosImagenPermitidos).toEqual([
      "cdn.example.com",
      "nuevo.example.com",
    ]);
    expect(saveSettings).toHaveBeenCalledTimes(1);
  });

  test("normaliza mayúsculas, espacios y comodines", async () => {
    const { plugin } = fakePlugin();
    await allowImageHost.call(plugin, "  *.Images.Example.com ,  ");
    expect(plugin.settings.dominiosImagenPermitidos).toEqual(["images.example.com"]);
  });

  test("ignora entradas inválidas", async () => {
    const { plugin, saveSettings } = fakePlugin();
    await allowImageHost.call(plugin, "ruta/con, con espacio, ");
    expect(plugin.settings.dominiosImagenPermitidos).toEqual([]);
    expect(saveSettings).not.toHaveBeenCalled();
  });

  test("no duplica un host ya presente con otra caja", async () => {
    const { plugin } = fakePlugin(["images.example.com"]);
    await allowImageHost.call(plugin, "IMAGES.EXAMPLE.COM");
    expect(plugin.settings.dominiosImagenPermitidos).toEqual(["images.example.com"]);
  });
});
