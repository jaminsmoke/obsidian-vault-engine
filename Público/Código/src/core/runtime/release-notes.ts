/**
 * Extrae la sección `## <version>` de las notas de release.
 * Devuelve `null` si la versión no existe o su sección está vacía.
 */
export function extractReleaseNotes(markdown: string, version: string): string | null {
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const heading = `## ${version}`;
  const start = lines.findIndex((line) => line.trim() === heading);
  if (start === -1) return null;

  let end = lines.length;
  for (let index = start + 1; index < lines.length; index += 1) {
    if (/^##\s+\S/.test(lines[index])) {
      end = index;
      break;
    }
  }

  const body = lines.slice(start + 1, end).join("\n").trim();
  return body || null;
}
