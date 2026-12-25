import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

// Runs against the static GitHub Pages export in out/ (npm run build:pages).
const page = (path) => readFileSync(new URL(`../out/${path}`, import.meta.url), "utf8");

test("exports the homepage with GitHub Pages paths", () => {
  const html = page("index.html");
  assert.match(html, /<title>Sania Asif \| Clinical Psychologist in Karachi &amp; Online Therapy<\/title>/i);
  assert.match(html, /Psychologist \| Addiction Recovery Specialist \| 18\+ Years of Clinical Experience/i);
  assert.match(html, /Online worldwide/i);
  assert.match(html, /href="tel:\+923002025956"/i);
  assert.match(html, /href="https:\/\/wa\.me\/923002025956"/i);
  assert.match(html, /instagram\.com\/opentalkcounselling/i);
  assert.match(html, /src="\/sania-asif-portrait\.jpeg"/);
  assert.match(html, /href="\/#contact"/);
  
});

test("keeps the blog hidden while no posts are published", () => {
  const html = page("index.html");
  assert.doesNotMatch(html, /From the blog/i);
  assert.doesNotMatch(html, /\/blog/);
  assert.doesNotMatch(html, /admin/i);
  assert.match(page("blog/index.html"), /Let’s find your way back/);
});

test("exports the testimonials page and a 404 page", () => {
  assert.match(page("testimonials/index.html"), /<title>Client Testimonials \| Sania Asif<\/title>/);
  for (const path of ["index.html", "testimonials/index.html"]) {
    const html = page(path);
    assert.match(html, /https:\/\/i\.ytimg\.com\/vi\/jazerxo0Vls\/hqdefault\.jpg/);
    assert.match(html, /https:\/\/i\.ytimg\.com\/vi\/ffaFkGtVALo\/hqdefault\.jpg/);
    assert.doesNotMatch(html, /hEHHrs-zUdE|cFPRjL5qYJ8/);
  }
  assert.ok(existsSync(new URL("../out/404.html", import.meta.url)));
});

test("exports search engine files and structured data", () => {
  assert.match(page("robots.txt"), /Allow: \//);
  assert.match(page("robots.txt"), /Sitemap: https:\/\/saniaasif\.org\/sitemap\.xml/);
  const sitemap = page("sitemap.xml");
  assert.match(sitemap, /<loc>https:\/\/saniaasif\.org\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/saniaasif\.org\/testimonials\/<\/loc>/);
  assert.doesNotMatch(sitemap, /\/blog/);

  const html = page("index.html");
  assert.match(html, /<link rel="canonical" href="https:\/\/saniaasif\.org"\/?>|<link rel="canonical" href="https:\/\/saniaasif\.org\/"\/?>/);
  assert.match(page("testimonials/index.html"), /<link rel="canonical" href="https:\/\/saniaasif\.org\/testimonials\/"/);
  assert.doesNotMatch(html, /name="robots" content="noindex"/);
  const json = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
  assert.ok(json, "homepage has JSON-LD");
  const types = JSON.parse(json[1])["@graph"].map(node => node["@type"]).flat();
  for (const type of ["Person", "MedicalBusiness", "FAQPage"]) assert.ok(types.includes(type), type);
  assert.match(html, /id="services"/);
  assert.match(html, /Relationship &amp; marriage counselling/);
  assert.match(html, /Do you offer online counselling outside Pakistan\?/);
});
