// Self-check for the game logic in index.html. Run: node check.mjs
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const src = html.split("/*logic*/")[1].split("/*/logic*/")[0];
const { CATS, buildDeck, wordCount, leaders } = new Function(src + ";return {CATS,buildDeck,wordCount,leaders}")();

for (const [c, ws] of Object.entries(CATS)) assert.equal(new Set(ws.map(w => w.toLowerCase())).size, ws.length, `duplicate in ${c}`);

const all = Object.keys(CATS), total = Object.values(CATS).flat().length;
assert.equal(buildDeck(all).length, total);
assert.equal(buildDeck([]).length, 0);
const recent = ["Sholay", "DDLJ"];
const d = buildDeck(["🎬 Bollywood Movies"], recent);
assert.deepEqual(d.slice(-2).map(c => c.word).sort(), [...recent].sort());

assert.equal(wordCount("Sholay"), 1);
assert.equal(wordCount("Kabhi Khushi Kabhie Gham"), 4);
assert.deepEqual(leaders([2, 5, 1]), [1]);
assert.deepEqual(leaders([3, 3, 1]), [0, 1]);

console.log(`ok — ${total} cards in ${all.length} categories`);
