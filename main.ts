import { mkdirSync, writeFileSync } from "node:fs";

const name = "MORVATH, THE UNENDED";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", name, "utf8");
