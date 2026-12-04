const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const sentence = "My references are available on request, but they charge $0.004 a token, and one of them is the GPU that evicted me.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), sentence, "utf8");
