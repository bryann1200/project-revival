import { readFile, writeFile } from "node:fs/promises";
const files = ["app.js", "filters.js", "weather.js", "filter-bounce.js", "route-maps.js", "google-map.js", "checkpoints.js", "landing.js", "sheets.js", "navigation.js", "accounts.js", "runtime-tail.js"];
const sources = await Promise.all(files.map(file => readFile(`public/jalan/${file}`, "utf8")));
await writeFile("public/jalan/runtime.js", `window.bootJalan=function(){\n${sources.join("\n")}\n};\n`);
