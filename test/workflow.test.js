"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const workflow = fs.readFileSync(
  path.resolve(__dirname, "../.github/workflows/build.yml"),
  "utf8"
);

test("the build workflow is least-privilege and uses immutable actions", () => {
  assert.match(workflow, /permissions:\s*\n\s+contents: read/);
  assert.match(workflow, /persist-credentials: false/);

  const actionReferences = [...workflow.matchAll(/uses:\s+\S+@(\S+)/g)];
  assert.equal(actionReferences.length, 2);
  actionReferences.forEach(([, reference]) => {
    assert.match(reference, /^[0-9a-f]{40}$/);
  });
});

test("the pull-request gate installs, tests, builds, and checks the artifact", () => {
  assert.match(workflow, /pull_request:/);
  assert.match(workflow, /run: npm ci/);
  assert.match(workflow, /run: npm test/);
  assert.match(workflow, /run: npm run build/);
  assert.match(workflow, /git diff --exit-code -- style\/main\.css/);
});
