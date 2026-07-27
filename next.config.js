import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const nextConfig = {
  // Pin the workspace root so a stray lockfile elsewhere on the machine
  // doesn't get inferred as the project root.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
