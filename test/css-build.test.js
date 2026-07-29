"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const sass = require("sass");

const root = path.resolve(__dirname, "..");

test("the committed stylesheet is the deterministic Sass build output", () => {
  const expected = sass.compile(
    path.join(root, "scss", "adventech.scss"),
    {
      logger: {
        warn() {},
        debug() {}
      },
      loadPaths: [path.join(root, "node_modules")],
      sourceMap: false,
      style: "expanded"
    }
  ).css + "\n";
  const actual = fs.readFileSync(
    path.join(root, "style", "main.css"),
    "utf8"
  );

  assert.equal(actual, expected);
});
