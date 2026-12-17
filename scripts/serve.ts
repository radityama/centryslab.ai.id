import { resolve } from "node:path";
import { startStaticServer } from "./lib/serve-static";

const port = Number(process.env.PORT ?? 3000);
const root = resolve(process.env.SERVE_ROOT ?? "dist");
try {
  const server = startStaticServer({ root, port, hostname: "0.0.0.0" });
  console.log(`Serving ${root} at http://0.0.0.0:${server.port}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
