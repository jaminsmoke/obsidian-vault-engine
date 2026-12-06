import { describe, expect, test } from "bun:test";
import { extractReleaseNotes } from "../src/lib/release-notes";

const markdown = [
  "# Notas de release",
  "",
  "## 0.3.9",
  "",
  "- Ajustes rediseñados.",
  "- Panel con navegación lista → detalle.",
  "",
  "### Detalle",
  "",
  "Un subtítulo no cierra la sección.",
  "",
  "## 0.3.8",
  "",
  "- Versión anterior.",
].join("\n");

describe("extractReleaseNotes", () => {
  test("devuelve la sección de la versión pedida", () => {
    const notes = extractReleaseNotes(markdown, "0.3.9");
    expect(notes).toContain("- Ajustes rediseñados.");
    expect(notes).toContain("- Panel con navegación lista → detalle.");
    expect(notes).toContain("### Detalle");
    expect(notes).toContain("Un subtítulo no cierra la sección.");
    expect(notes).not.toContain("Versión anterior.");
  });

  test("devuelve null si la versión no existe", () => {
    expect(extractReleaseNotes(markdown, "0.4.0")).toBeNull();
  });

  test("devuelve null si la sección está vacía", () => {
    expect(extractReleaseNotes("## 0.4.0\n\n## 0.3.9\n\n- Algo", "0.4.0")).toBeNull();
  });

  test("acepta saltos de línea de Windows", () => {
    const crlf = markdown.replace(/\n/g, "\r\n");
    expect(extractReleaseNotes(crlf, "0.3.9")).toContain("- Ajustes rediseñados.");
  });

  test("funciona con la última sección del documento", () => {
    expect(extractReleaseNotes(markdown, "0.3.8")).toBe("- Versión anterior.");
  });
});
