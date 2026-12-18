// GitHub Pages has no SPA fallback: a refresh on /app or /login would show a 404.
// Serving index.html as 404.html makes those URLs load the app (the router then shows the right page).
import { copyFileSync, writeFileSync } from "node:fs";
copyFileSync("dist/index.html", "dist/404.html");
writeFileSync("dist/.nojekyll", "");
