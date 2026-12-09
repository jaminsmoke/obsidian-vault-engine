import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const path = process.env.BROWSER_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const url = process.env.P103_URL ?? "http://127.0.0.1:8793/";
const browser = await puppeteer.launch({ executablePath: path });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => { errors.push(error.message); });
  await page.setViewport({ width: 1440, height: 900 });
  const click = async (label) => {
    const index = await page.$$eval("button", (elements, wanted) => elements.findIndex((button) => button.textContent === wanted), label);
    assert(index >= 0, "No se encuentra el botón " + label);
    await (await page.$$("button"))[index].click();
  };
  const status = (text) => page.waitForFunction((wanted) =>
    document.querySelector("[role=status]").textContent.includes(wanted), { timeout: 8000 }, text);
  const title = await page.goto(url);
  assert(title?.ok());
  await page.waitForSelector("canvas[data-ready=true]");
  await status("7 nodos");
  await click("Nuevo");
  await status("0 nodos");

  const toolbar = ".p103-wasm-toolbar";
  const config = ".p103-inspector textarea";
  const pick = ".p103-inspector > label select";
  const source = ".p103-inspector details label:nth-of-type(1) select";
  const target = ".p103-inspector details label:nth-of-type(2) select";
  for (const kind of ["event", "if", "return", "print"]) {
    await page.select(toolbar + ":nth-of-type(2) label:first-child select", kind);
    await click("Añadir nodo");
    await status("Nodo añadido");
  }
  await page.select(pick, "event-1");
  await page.locator(config).fill(JSON.stringify({
    id: "event-1", type: "event", event: "manual", label: "Inicio",
    value: { full_name: "prueba/archivo", pushed_at: "2026-09-01T10:00:00Z" },
    inputs: { dias: { type: "number", min: 0, default: 30 } },
  }));
  await click("Aplicar configuración");
  await status("Configuración aplicada");
  await page.click(".p103-inspector summary");

  async function connect(from, to, expected = "Conexión creada") {
    const selectLabel = async (selector, label) => {
      const match = await page.$eval(selector, (element, title) =>
        [...element.options].find((item) => item.text === title)?.value, label);
      assert(match, "No se encuentra el pin " + label);
      await page.select(selector, match);
    };
    await selectLabel(source, from);
    await selectLabel(target, to);
    await click("Conectar");
    await status(expected);
  }

  await connect("Inicio · Salida", "Condición · Valor", "mismo tipo");
  await connect("Inicio · dias", "Condición · Valor", "Conecta antes");
  await connect("Inicio · Salida", "Condición · Entrada");
  await connect("Condición · Sí", "Devolver resultado · Entrada");
  await connect("Condición · No", "Mostrar resultado · Entrada");
  await connect("Inicio · dias", "Condición · Valor");
  await click("Deshacer");
  await page.select(pick, "if-1");
  assert.doesNotMatch(await page.$eval(config, (field) => field.value), /input\.dias/);
  await click("Rehacer");
  await page.select(pick, "if-1");
  assert.match(await page.$eval(config, (field) => field.value), /input\.dias/);

  await click("Simular ejecución");
  await status("Simulación completada");
  let result = await page.$eval(".p103-wasm pre", (output) => JSON.parse(output.textContent));
  assert.equal(result["return-1"].full_name, "prueba/archivo");
  await page.select(pick, "event-1");
  const original = JSON.parse(await page.$eval(config, (field) => field.value));
  original.inputs.dias.default = 120;
  await page.locator(config).fill(JSON.stringify(original));
  await click("Aplicar configuración");
  await click("Simular ejecución");
  await status("Simulación completada");
  result = await page.$eval(".p103-wasm pre", (output) => JSON.parse(output.textContent));
  assert.equal(result["Mostrar resultado"].full_name, "prueba/archivo");
  assert.equal(result["return-1"], undefined);
  await click("Deshacer");
  await page.locator(toolbar + " input").fill("Workflow nuevo");
  await click("Guardar");
  await status("Guardado · Workflow nuevo.workflow");

  await page.reload();
  await page.waitForSelector("canvas[data-ready=true]");
  await page.select(toolbar + ":nth-of-type(1) select", "Workflow nuevo.workflow");
  await click("Abrir");
  await status("4 nodos · 3 conexiones de ejecución");
  await page.select(pick, "if-1");
  assert.match(await page.$eval(config, (field) => field.value), /input\.dias/);
  await click("Simular ejecución");
  await status("Simulación completada");
  result = await page.$eval(".p103-wasm pre", (output) => JSON.parse(output.textContent));
  assert.equal(result["return-1"].full_name, "prueba/archivo");
  assert.deepEqual(errors, []);
  await mkdir(new URL("./results/", import.meta.url), { recursive: true });
  await page.screenshot({ path: fileURLToPath(new URL("./results/workflows-editor.png", import.meta.url)) });
  console.log("Creación, conexión tipada, rechazo, edición, deshacer/rehacer, guardado, reapertura y ejecución verificados.");
} finally {
  await browser.close();
}
