import assert from "node:assert/strict";
import process from "node:process";
import { readFileSync, existsSync } from "node:fs";
import { paths, url } from "./src/data/site.js";

const read = (file) => readFileSync("dist/" + file, "utf8");
const sitemap = read("sitemap.xml");
const robots = read("robots.txt");
const live = robots.includes("Sitemap:");
const origin = live ? new URL(robots.split("Sitemap:")[1].trim()).origin : "";
if (process.env.WORKERS_CI === "1") {
  const expected =
    process.env.WORKERS_CI_BRANCH === "main" &&
    process.env.SITE_INDEX !== "false";
  assert.equal(live, expected, "Incorrect Cloudflare branch indexing mode");
  if (live && !process.env.SITE_URL)
    assert.equal(origin, "https://shreejitravelss.in");
}
const titles = new Set();
const descriptions = new Set();
for (const path of paths) {
  const missing = path === "/404";
  const html = read(missing ? "404.html" : url(path).slice(1) + "index.html");
  assert.equal(html.match(/<h1>/g)?.length, 1, path);
  titles.add(html.match(/<title>(.+?)<\/title>/)[1]);
  descriptions.add(html.match(/name="description" content="(.+?)"/)[1]);
  assert.ok(html.includes('property="og:image"'));
  assert.equal(html.includes('content="noindex,follow"'), !live || missing);
  assert.equal(html.includes('content="index,follow"'), live && !missing);
  if (missing) assert.ok(!html.includes('rel="canonical"'));
  for (const [, asset] of html.matchAll(/\/media\/([\w.-]+)/g)) {
    assert.ok(existsSync("dist/media/" + asset), asset);
  }
  for (const [, href] of html.matchAll(/href="(\/[^"]*)"/g)) {
    const [file, hash] = href.split("#");
    assert.ok(existsSync("dist" + file), href);
    if (hash)
      assert.ok(
        read(file.slice(1) + "index.html").includes('id="' + hash + '"'),
        href,
      );
  }
  if (missing) continue;
  if (live) {
    const canonical = origin + url(path);
    assert.ok(html.includes('rel="canonical" href="' + canonical + '"'));
    assert.ok(sitemap.includes("<loc>" + canonical + "</loc>"));
  }
  const graph = JSON.parse(
    html.match(/application\/ld\+json">(.+?)<\/script>/)[1],
  )["@graph"];
  assert.ok(
    graph.some(
      (item) =>
        item["@type"] === "Organization" && item.telephone === "+919816012459",
    ),
  );
  if (path !== "/")
    assert.equal(
      graph.find((item) => item["@type"] === "BreadcrumbList").itemListElement
        .length,
      2,
    );
}
assert.equal(titles.size, paths.length);
assert.equal(descriptions.size, paths.length);
assert.equal(
  (sitemap.match(/<loc>/g) || []).length,
  live ? paths.length - 1 : 0,
);
console.log("Verified", paths.length, "HTML documents and local assets");
