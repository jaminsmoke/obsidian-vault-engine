import { expect, test } from "bun:test";
import { projectBaseRows } from "./rows";
import { publishPrepared } from "./swap";
import { BasePublications } from "./publications";

const paths = { current: "actual", previous: "anterior", prepared: "pendiente" };
const timestamp = "2026-12-08T11:00:00.000Z";
const output = {
  id: "salida", type: "return" as const, name: "repositorios",
  base: { repositorio: "full_name", archivado: "archived" },
};

test("una Base guarda únicamente las columnas elegidas y metadatos de publicación", () => {
  const projection = projectBaseRows("github.repos", {
    node: output, data: [{ full_name: "equipo/ejemplo", archived: false, extra: "campo sin exportar" }],
  }, timestamp);
  expect(projection.rows.map((row) => row.name)).toEqual(["fila-0001.md"]);
  const properties = Bun.YAML.parse(projection.rows[0].content.split("---")[1]);
  expect(properties).toEqual({
    repositorio: "equipo/ejemplo",
    archivado: false,
    composio_generado: true,
    composio_workflow: "github.repos",
    composio_salida: "repositorios",
    composio_registro: "fila",
    composio_actualizado: timestamp,
  });
  expect(projection.rows[0].content).not.toContain("campo sin exportar");
});

test("una ejecución sin coincidencias prepara una publicación vacía", () => {
  const projection = projectBaseRows("github.repos", { node: output, data: [] }, timestamp);
  expect(projection.rows).toHaveLength(0);
  expect(Bun.YAML.parse(projection.manifest.split("---")[1])).toMatchObject({
    composio_registro: "publicacion", composio_filas: 0,
  });
});

function storage(initial: [string, string][], failPublication = false) {
  const disk = new Map(initial);
  return {
    disk,
    exists: (path: string) => Promise.resolve(disk.has(path)),
    recycle: (path: string) => { disk.delete(path); return Promise.resolve(); },
    move: (from: string, to: string) => {
      if (failPublication && from === paths.prepared) return Promise.reject(new Error("falló el guardado"));
      const value = disk.get(from);
      if (value === undefined || disk.has(to)) return Promise.reject(new Error("ruta inválida"));
      disk.delete(from);
      disk.set(to, value);
      return Promise.resolve();
    },
  };
}

test("solo la generación activa se reemplaza y se conserva la publicación anterior inmediata", async () => {
  const disk = storage([["actual", "vieja"], ["anterior", "obsoleta"], ["pendiente", "nueva"]]);
  await publishPrepared(disk, paths, () => {});
  expect([...disk.disk]).toEqual([["anterior", "vieja"], ["actual", "nueva"]]);
});

test("una publicación fallida restaura la Base anterior", async () => {
  const disk = storage([["actual", "vieja"], ["pendiente", "nueva"]], true);
  const failure = await publishPrepared(disk, paths, () => {}).then(() => null, (error: unknown) => error);
  expect(failure).toBeInstanceOf(Error);
  expect(disk.disk.get("actual")).toBe("vieja");
  expect(disk.disk.get("pendiente")).toBe("nueva");
});

test("dos publicaciones en la misma salida conservan la generación inmediatamente anterior", async () => {
  const disk = storage([["actual", "vieja"], ["primera", "A"], ["segunda", "B"]]);
  const queue = new BasePublications();
  await Promise.all([
    queue.enqueue("repos", () => publishPrepared(disk, { ...paths, prepared: "primera" }, () => {})),
    queue.enqueue("repos", () => publishPrepared(disk, { ...paths, prepared: "segunda" }, () => {})),
  ]);
  expect([...disk.disk]).toEqual([["anterior", "A"], ["actual", "B"]]);
});

test("un cambio de cuenta durante el último movimiento restaura la generación válida", async () => {
  const disk = storage([["actual", "vieja"], ["pendiente", "nueva"]]);
  const failure: unknown = await publishPrepared(disk, paths, () => {
    if (disk.disk.get("actual") === "nueva") throw new Error("cambio de cuenta");
  }).catch((error: unknown) => error);
  expect(failure).toEqual(new Error("cambio de cuenta"));
  expect(disk.disk.get("actual")).toBe("vieja");
  expect(disk.disk.get("pendiente")).toBe("nueva");
});

test("otra salida avanza de forma independiente y un fallo no bloquea la cola", async () => {
  const queue = new BasePublications();
  let finish!: () => void;
  const blocked = new Promise<void>((resolve) => { finish = resolve; });
  const first = queue.enqueue("repos", async () => {
    await blocked;
    throw new Error("falló");
  }).catch((error: unknown) => error);
  const order: string[] = [];
  const next = queue.enqueue("repos", () => { order.push("repos"); return Promise.resolve(); });
  await queue.enqueue("otra", () => { order.push("otra"); return Promise.resolve(); });
  expect(order).toEqual(["otra"]);
  finish();
  expect(await first).toEqual(new Error("falló"));
  await next;
  expect(order).toEqual(["otra", "repos"]);
});
