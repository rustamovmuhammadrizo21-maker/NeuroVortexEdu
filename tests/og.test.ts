import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LOGO_SVG } from "../src/lib/logoSvg";

test("Ulashish rasmi: logotip public/icon.svg bilan bir xil", () => {
  assert.equal(LOGO_SVG, readFileSync("public/icon.svg", "utf8").trim());
});

test("Ulashish rasmi: og.tsx diskdan fayl o'qimaydi", () => {
  // Vercel funksiyasida public papkasi yo'q, diskdan o'qish 500 xatoga olib keladi
  assert.doesNotMatch(readFileSync("src/lib/og.tsx", "utf8"), /node:fs|readFile|process\.cwd/);
});
