import { configDirNormOf, isNoiseFolder, type RuleEvalAdapter } from "./types";

/** `"stop"` corta el recorrido (tope alcanzado) y lo marca como parcial. */
export type WalkSignal = "stop" | undefined;

export type WalkFoldersOptions = {
  /** Se llama con cada archivo en orden BFS; devolver `"stop"` corta el recorrido. */
  onFile: (file: string) => WalkSignal | Promise<WalkSignal>;
};

export type WalkFoldersResult = {
  /** True si se cortó por `"stop"` o porque una carpeta no se pudo listar. */
  partial: boolean;
};

/**
 * Recorrido BFS común de la evaluación (P231): lista `scopePath` ("" = raíz),
 * encola las subcarpetas que no son ruido (`isNoiseFolder` + `configDir`) y
 * entrega los archivos de cada carpeta a `onFile`. Si una carpeta no se puede
 * listar o `onFile` devuelve `"stop"`, termina con `partial: true`. El tope
 * (`cap`) y qué archivos cuentan lo decide cada evaluador en `onFile`.
 */
export async function walkFolders(
  adapter: RuleEvalAdapter,
  scopePath: string,
  options: WalkFoldersOptions,
): Promise<WalkFoldersResult> {
  const configDirNorm = configDirNormOf(adapter);
  const queue: string[] = [scopePath];
  while (queue.length > 0) {
    const folder = queue.shift() as string;
    let listed: { files: string[]; folders: string[] };
    try {
      listed = await adapter.list(folder);
    } catch {
      return { partial: true };
    }
    for (const sub of listed.folders) {
      if (!isNoiseFolder(sub, configDirNorm)) queue.push(sub);
    }
    for (const file of listed.files) {
      if ((await options.onFile(file)) === "stop") return { partial: true };
    }
  }
  return { partial: false };
}
