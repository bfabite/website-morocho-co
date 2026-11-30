import { writeFileSync } from "node:fs";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const home = `${basePath}/en/`;

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Morocho Construction</title>
    <meta http-equiv="refresh" content="0; url=${home}" />
    <link rel="canonical" href="${home}" />
    <script>location.replace(${JSON.stringify(home)});</script>
  </head>
  <body>
    <p><a href="${home}">Morocho Construction</a></p>
  </body>
</html>
`;

writeFileSync(new URL("../out/index.html", import.meta.url), html);
writeFileSync(new URL("../out/.nojekyll", import.meta.url), "");
