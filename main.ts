import * as fs from "node:fs";

const line =
  "THE UNDERSTUDY: one actor plays every villager — swap bodies mid-conversation to frame the mayor, woo the baker, solve your own murder.";

// /output is a mount in the grader; create it locally if missing, then
// clear its CONTENTS only — never remove the directory itself.
fs.mkdirSync("/output", { recursive: true });
for (const name of fs.readdirSync("/output")) {
  fs.rmSync(`/output/${name}`, { recursive: true, force: true });
}

fs.writeFileSync("/output/entry.txt", line, "utf8");
