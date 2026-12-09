import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const files = new Map([
  ["/", ["index.html", "text/html"]],
  ["/main.js", ["main.js", "text/javascript"]],
  ["/styles.css", ["styles.css", "text/css"]],
]);
const server = createServer(async (req, res) => {
  try {
    const [file, type] = files.get(new URL(req.url, "http://localhost").pathname) ?? [];
    if (!file) return res.writeHead(404).end();
    const data = await readFile(new URL("dist/preview/" + file, import.meta.url));
    res.writeHead(200, { "content-type": type + "; charset=utf-8", "cache-control": "no-store" }).end(data);
  } catch {
    res.writeHead(500).end();
  }
});
server.listen(Number(process.env.PORT ?? 8793), "127.0.0.1",
  () => console.log("http://127.0.0.1:" + server.address().port + "/"));
