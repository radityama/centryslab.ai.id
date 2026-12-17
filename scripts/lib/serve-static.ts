import { existsSync } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { contentTypeFor } from "./build-site";

const SECURITY_HEADERS: Record<string, string> = {
  "Content-Security-Policy":
    "default-src 'none'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self'; script-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; object-src 'none'",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
};

function cacheControlFor(pathname: string): string {
  if (pathname === "/" || pathname.endsWith(".html") || pathname === "/robots.txt") {
    return "public, max-age=0, must-revalidate";
  }
  if (
    pathname.startsWith("/assets/fonts/") ||
    pathname.startsWith("/assets/app-icons/") ||
    pathname.startsWith("/assets/icons/") ||
    pathname.startsWith("/assets/js/")
  ) {
    return "public, max-age=31536000, immutable";
  }
  return "public, max-age=86400";
}

export interface StaticServerOptions {
  root: string;
  port: number;
  hostname?: string;
}

export function startStaticServer(options: StaticServerOptions) {
  const root = resolve(options.root);
  const indexFile = join(root, "index.html");
  if (!existsSync(indexFile)) {
    throw new Error(`No build found at ${root}. Run "bun run build" first.`);
  }

  return Bun.serve({
    port: options.port,
    hostname: options.hostname ?? "0.0.0.0",
    async fetch(request) {
      const url = new URL(request.url);
      if (url.pathname === "/healthz") {
        return new Response("ok\n", {
          status: 200,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store",
            ...SECURITY_HEADERS,
          },
        });
      }

      let pathname: string;
      try {
        pathname = decodeURIComponent(url.pathname);
      } catch {
        return new Response("Bad request\n", { status: 400 });
      }
      if (pathname === "/") pathname = "/index.html";
      const candidate = resolve(root, `.${normalize(pathname)}`);
      if (candidate !== root && !candidate.startsWith(root + sep)) {
        return new Response("Not found\n", { status: 404 });
      }

      let filePath = candidate;
      let status = 200;
      try {
        const info = await stat(filePath);
        if (info.isDirectory()) filePath = join(filePath, "index.html");
      } catch {
        status = 404;
        filePath = join(root, "404.html");
      }

      let body: Buffer;
      try {
        body = await readFile(filePath);
      } catch {
        return new Response("Not found\n", {
          status: 404,
          headers: { "Content-Type": "text/plain; charset=utf-8", ...SECURITY_HEADERS },
        });
      }

      const headers: Record<string, string> = {
        "Content-Type": contentTypeFor(filePath),
        "Cache-Control": status === 404 ? "no-store" : cacheControlFor(pathname),
        ...SECURITY_HEADERS,
      };
      const ext = extname(filePath).toLowerCase();
      const compressible = [".html", ".css", ".js", ".svg", ".txt", ".xml", ".json"].includes(ext);
      const acceptEncoding = request.headers.get("accept-encoding") ?? "";
      if (compressible && body.length > 1024 && acceptEncoding.includes("gzip")) {
        body = Buffer.from(Bun.gzipSync(new Uint8Array(body)));
        headers["Content-Encoding"] = "gzip";
        headers.Vary = "Accept-Encoding";
      }
      return new Response(request.method === "HEAD" ? null : new Uint8Array(body), {
        status,
        headers,
      });
    },
  });
}
