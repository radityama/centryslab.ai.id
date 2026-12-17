import { existsSync } from "node:fs";
import { join, resolve } from "node:path";

/**
 * In this sandbox the browser needs a local sysroot for shared libraries and
 * fonts. Standard CI images get those from `playwright install --with-deps`.
 * If the local sysroot exists, point the child browser at it before launch.
 */
export function configureBrowserEnv() {
  const root = resolve(import.meta.dir, "../..");
  const libDir = join(root, ".reference-cache/sysroot/usr/lib/x86_64-linux-gnu");
  const lib64Dir = join(root, ".reference-cache/sysroot/lib/x86_64-linux-gnu");
  if (existsSync(libDir)) {
    process.env.LD_LIBRARY_PATH = [libDir, lib64Dir, process.env.LD_LIBRARY_PATH]
      .filter(Boolean)
      .join(":");
    const fontConfig = join(root, ".reference-cache/fonts.conf");
    if (existsSync(fontConfig)) {
      process.env.FONTCONFIG_FILE = fontConfig;
      process.env.FONTCONFIG_PATH = join(root, ".reference-cache");
    }
  }
}
