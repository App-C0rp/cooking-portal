import assert from "node:assert/strict";
import test from "node:test";

import { ESLint } from "eslint";

const lintOptions = { filePath: "tests/tooling/import-fixture.ts" };
const importFixture = `import { z } from "zod";
import external from "next";
import path from "node:path";
import "./z-first.css";
import "./a-second.css";
import sibling from "./sibling";
import parent from "../parent";
import aliased from "@/lib/utils";

export { aliased, external, parent, path, sibling, z };
`;

test("rejects imports that are out of order", async () => {
  const [result] = await new ESLint().lintText(importFixture, lintOptions);

  assert.ok(
    result.messages.some(
      ({ ruleId, severity }) => ruleId === "import-x/order" && severity === 2,
    ),
  );
});

test("sorts import groups without moving side-effect imports", async () => {
  const eslint = new ESLint({ fix: true });
  const [result] = await eslint.lintText(importFixture, lintOptions);

  assert.equal(result.errorCount, 0);
  assert.equal(
    result.output,
    `import path from "node:path";

import external from "next";
import { z } from "zod";

import "./z-first.css";
import "./a-second.css";
import aliased from "@/lib/utils";

import parent from "../parent";
import sibling from "./sibling";

export { aliased, external, parent, path, sibling, z };
`,
  );
  const [secondPass] = await eslint.lintText(result.output, lintOptions);
  assert.equal(secondPass.output, undefined);
});

test("fixes type-only imports without causing recurring edits", async () => {
  const eslint = new ESLint({ fix: true });
  const [result] = await eslint.lintText(
    'import { Metadata } from "next";\n\nexport interface Props { metadata: Metadata }\n',
    lintOptions,
  );

  assert.equal(result.errorCount, 0);
  assert.match(result.output, /import \{ type Metadata \} from "next";/);
  const [secondPass] = await eslint.lintText(result.output, lintOptions);
  assert.equal(secondPass.output, undefined);
});
