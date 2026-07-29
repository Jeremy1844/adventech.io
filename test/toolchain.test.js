"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const packageJson = JSON.parse(
  fs.readFileSync(path.join(root, "package.json"), "utf8")
);
const packageLock = JSON.parse(
  fs.readFileSync(path.join(root, "package-lock.json"), "utf8")
);

test("uses the pinned supported Sass and Node toolchain", () => {
  assert.equal(packageJson.private, true);
  assert.equal(packageJson.packageManager, "npm@11.16.0");
  assert.equal(packageJson.engines.node, "24.18.0");
  assert.equal(packageJson.engines.npm, "11.16.0");
  assert.equal(packageJson.devDependencies.sass, "1.102.0");
  assert.equal(packageJson.devDependencies["node-sass"], undefined);
  assert.equal(packageJson.dependencies, undefined);
  assert.equal(packageLock.lockfileVersion, 3);
});

test("declares deterministic build and test commands", () => {
  assert.equal(packageJson.scripts.build, "npm run build-css");
  assert.equal(
    packageJson.scripts["build-css"],
    "sass --load-path=node_modules --quiet-deps --silence-deprecation=import --style=expanded --no-source-map scss/adventech.scss style/main.css"
  );
  assert.equal(packageJson.scripts.test, "node --test");
});
