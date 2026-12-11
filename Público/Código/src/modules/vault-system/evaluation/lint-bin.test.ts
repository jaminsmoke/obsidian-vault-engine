import { describe, expect, test } from "bun:test";
import { t, withLocale } from "../../../core/i18n";
import {
  isLintSpawnFailure,
  lintExecErrorText,
  lintProcessInvocation,
  lintSafeModeBlock,
  quoteCmdArg,
  resolveLintBin,
} from "./lint-bin";

describe("resolveLintBin (P222)", () => {
  test("en win32 npm, pnpm y yarn son shims .cmd; bun no", () => {
    expect(resolveLintBin("win32", "npm")).toBe("npm.cmd");
    expect(resolveLintBin("win32", "pnpm")).toBe("pnpm.cmd");
    expect(resolveLintBin("win32", "yarn")).toBe("yarn.cmd");
    expect(resolveLintBin("win32", "bun")).toBe("bun");
  });

  test("fuera de win32 el nombre no cambia", () => {
    for (const platform of ["linux", "darwin"] as const) {
      expect(resolveLintBin(platform, "npm")).toBe("npm");
      expect(resolveLintBin(platform, "pnpm")).toBe("pnpm");
      expect(resolveLintBin(platform, "yarn")).toBe("yarn");
      expect(resolveLintBin(platform, "bun")).toBe("bun");
    }
  });
});

describe("lintProcessInvocation (P222)", () => {
  test("win32 lanza el .cmd vía cmd.exe sin shell:true y nombra el shim", () => {
    for (const bin of ["npm", "pnpm"] as const) {
      const invocation = lintProcessInvocation("win32", [bin, "run", "lint"]);
      expect(invocation.file).toBe("cmd.exe");
      expect(invocation.args.slice(0, 3)).toEqual(["/d", "/s", "/c"]);
      expect(invocation.args[3]).toBe(`${bin}.cmd run lint`);
      expect(invocation.binary).toBe(`${bin}.cmd`);
    }
    const yarn = lintProcessInvocation("win32", ["yarn", "lint"]);
    expect(yarn.file).toBe("cmd.exe");
    expect(yarn.args[3]).toBe("yarn.cmd lint");
    expect(yarn.binary).toBe("yarn.cmd");
  });

  test("win32 deja bun como ejecutable directo", () => {
    expect(lintProcessInvocation("win32", ["bun", "run", "lint"])).toEqual({
      file: "bun",
      args: ["run", "lint"],
      binary: "bun",
    });
  });

  test("en el resto de plataformas execFile recibe el binario y el argv", () => {
    expect(lintProcessInvocation("linux", ["npm", "run", "lint"])).toEqual({
      file: "npm",
      args: ["run", "lint"],
      binary: "npm",
    });
    expect(lintProcessInvocation("darwin", ["bun", "run", "lint"]).file).toBe("bun");
  });

  test("cita argumentos con espacios o comillas para cmd", () => {
    expect(quoteCmdArg("lint")).toBe("lint");
    expect(quoteCmdArg("mi script")).toBe('"mi script"');
    expect(quoteCmdArg('a"b')).toBe('"a""b"');
    const invocation = lintProcessInvocation("win32", ["npm", "run", "mi script"]);
    expect(invocation.args[3]).toBe('npm.cmd run "mi script"');
  });
});

describe("lintExecErrorText (P222)", () => {
  test("nombra el binario, la causa y un stderr recortado", () => {
    const es = withLocale("es", () =>
      lintExecErrorText("npm.cmd", "ENOENT", "  no such file  \n"),
    );
    expect(es).toContain("npm.cmd");
    expect(es).toContain("ENOENT");
    expect(es).toContain("no such file");
    const en = withLocale("en", () => lintExecErrorText("yarn.cmd", "EINVAL", ""));
    expect(en).toContain("yarn.cmd");
    expect(en).toContain("EINVAL");
    expect(en).not.toContain("undefined");
  });

  test("ENOENT es fallo de arranque; un exit 1 con salida es el lint", () => {
    expect(isLintSpawnFailure({ code: 1, output: "", cause: "ENOENT" })).toBe(true);
    expect(isLintSpawnFailure({ code: -1, output: "" })).toBe(true);
    expect(isLintSpawnFailure({ code: 1, output: "1 error", cause: "exit 1" })).toBe(false);
  });
});

describe("lintSafeModeBlock (P222)", () => {
  test("la raíz no es una carpeta que se pueda confiar", () => {
    expect(lintSafeModeBlock("")).toBe("root");
    expect(lintSafeModeBlock("Código")).toBe("folder");
  });

  test("el aviso de confiar en la carpeta menciona notas y bloques", () => {
    expect(withLocale("es", () => t("vs.panel.ruleLintRemember"))).toMatch(/notas y los bloques/);
    expect(withLocale("en", () => t("vs.panel.ruleLintRemember"))).toMatch(/notes and blocks/);
    expect(withLocale("es", () => t("vs.panel.ruleLintBlockedRoot"))).toMatch(/raíz/);
    expect(withLocale("es", () => t("vs.panel.ruleLintBlockedRoot"))).toMatch(/modo seguro/);
  });
});
