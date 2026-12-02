// The Dinner Table Argument Line
// slug: u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// Gate: one sentence, 1-180 characters; judged on wit, originality, relatability, brevity.
// Revised: added "actually" to sharpen the accusation, replaced the semicolon with an
// em-dash so the second half lands as the punch, and cut "people just like" to "they like"
// so the line hits faster out loud.
const LINE = "Nobody actually likes truffle fries — they like being the kind of person who orders truffle fries.";
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
