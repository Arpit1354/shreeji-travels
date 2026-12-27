import { createServer, loadEnv } from "vite";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { pages, paths, tel } from "./src/data/site.js";
import { business } from "./src/data/business.js";
import process from "node:process";
const env = {
  ...loadEnv("production", process.cwd(), "SITE_"),
  ...process.env,
};
const base = env.SITE_URL ? new URL(env.SITE_URL).origin : "";
const live = base.startsWith("https://") && env.SITE_INDEX === "true";
if (env.SITE_INDEX === "true" && !live) throw Error("Set HTTPS SITE_URL");
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
});
const template = await readFile("dist/index.html", "utf8");
const absolute = (p) => base + (p === "/" ? p : p + "/");
const escape = (s) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;");
try {
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");
  for (const path of paths) {
    const [label, name, description] = pages[path],
      title = name + " | " + business.name,
      missing = path === "/404";
    const link = absolute(path);
    const org = {
      "@type": "Organization",
      "@id": base + "/#org",
      name: business.name,
      telephone: tel,
      email: business.email,
      url: base + "/",
      logo: base + "/media/logo.png",
      areaServed: ["Chandigarh", "Tricity", "Baddi"],
    };
    const graph = [
      org,
      {
        "@type": "WebSite",
        name: business.name,
        url: base + "/",
        publisher: { "@id": org["@id"] },
      },
    ];
    if (!["/terms", "/privacy"].includes(path))
      graph.push({
        "@type": "Service",
        serviceType: business.vehicle + " rental",
        provider: { "@id": org["@id"] },
        areaServed: org.areaServed,
      });
    if (path !== "/")
      graph.push({
        "@type": "BreadcrumbList",
        itemListElement: ["Home", label].map((name, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: i ? link : base + "/",
        })),
      });
    const head = [
      "<title>" + escape(title) + "</title>",
      '<meta name="description" content="' + escape(description) + '">',
      '<meta name="robots" content="' +
        (live && !missing ? "index,follow" : "noindex,follow") +
        '">',
      '<link rel="apple-touch-icon" href="/media/logo.png">',
      ...Object.entries({
        title,
        description,
        type: "website",
        image: base + "/media/road1080.jpeg",
        ...(base ? { url: link } : {}),
      }).map(
        ([k, v]) =>
          '<meta property="og:' + k + '" content="' + escape(v) + '">',
      ),
    ];
    if (path === "/") {
      head.unshift(
        '<link rel="preload" as="image" fetchpriority="high" type="image/avif" imagesrcset="/media/road640.avif 640w, /media/road1080.avif 1080w, /media/road1920.avif 1920w" imagesizes="(max-width: 700px) 100vw, 90vw">',
      );
    }
    if (!missing) {
      if (base) head.push('<link rel="canonical" href="' + link + '">');
      head.push(
        '<script type="application/ld+json">' +
          JSON.stringify({
            "@context": "https://schema.org",
            "@graph": graph,
          }) +
          "</script>",
      );
    }
    const dir = "dist" + (missing ? "" : path);
    await mkdir(dir, { recursive: true });
    const html = template
      .replace(/<title>.*?<\/title>/, head.join("\n"))
      .replace(
        '<div id="root"></div>',
        () =>
          '<div id="root">' +
          renderToString(createElement(App, { path })) +
          "</div>",
      );
    await writeFile(dir + (missing ? "/404.html" : "/index.html"), html);
  }
  await writeFile(
    "dist/robots.txt",
    "User-agent: *\nAllow: /\n" +
      (live ? "Sitemap: " + base + "/sitemap.xml\n" : ""),
  );
  await writeFile(
    "dist/sitemap.xml",
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      (live
        ? paths
            .filter((p) => p != "/404")
            .map((p) => "<url><loc>" + absolute(p) + "</loc></url>")
            .join("")
        : "") +
      "</urlset>",
  );
} finally {
  await server.close();
}
